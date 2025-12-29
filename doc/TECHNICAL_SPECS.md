# LINAMVE - Especificaciones Técnicas del Proyecto

Este documento contiene toda la información técnica, estructura de archivos, dependencias y configuraciones necesarias para que un LLM (Modelo de Lenguaje) o un desarrollador pueda replicar exactamente la aplicación web **LINAMVE**.

## 1. Descripción del Proyecto
LINAMVE es una Single Page Application (SPA) construida con **React** y **TypeScript**. Sirve como plataforma de gestión para competiciones de artes marciales, permitiendo a los usuarios ver rankings, eventos y perfiles de atletas. El diseño utiliza una estética "Dark Mode" moderna con colores vibrantes y efectos de cristal (glassmorphism).

## 2. Stack Tecnológico

*   **Core:** React 18+
*   **Lenguaje:** TypeScript
*   **Estilos:** Tailwind CSS (vía CDN/Script en este entorno, o PostCSS en producción)
*   **Enrutamiento:** React Router DOM (v6+)
*   **Iconografía:** Lucide React
*   **Gráficos:** Recharts
*   **Animaciones:** GSAP, CSS nativo y Tailwind utilities
*   **Scroll:** Scroll nativo del navegador con `scroll-behavior: smooth`.

## 3. Estructura de Archivos

El proyecto debe mantener estrictamente la siguiente estructura de carpetas y archivos:

```text
/
├── index.html          # Punto de entrada, config Tailwind, fuentes
├── index.tsx           # Montaje de React
├── App.tsx             # Configuración de Rutas
├── types.ts            # Interfaces TypeScript
├── constants.ts        # Base de datos Mock (Categorías Oficiales y Eventos)
├── metadata.json       # Metadatos del proyecto
├── components/
│   ├── Layout.tsx      # Estructura principal (Navs + Content)
│   ├── TopNav.tsx      # Barra de navegación superior (Desktop)
│   ├── BottomNav.tsx   # Barra de navegación inferior (Mobile)
│   ├── BentoGrid.tsx   # Grid de dashboard principal
│   └── Logo.tsx        # Componente SVG del Logo corporativo
├── pages/
│   ├── Login.tsx       # Pantalla de acceso
│   ├── Register.tsx    # Pantalla de registro
│   ├── Home.tsx        # Dashboard principal
│   ├── Rankings.tsx    # Tabla de posiciones con Triangulación de Códigos
│   ├── Events.tsx      # Calendario con Info de Promotores
│   └── Profile.tsx     # Perfil de usuario y estadísticas
└── doc/
    ├── TECHNICAL_SPECS.md
    └── USER_MANUAL.md
```

## 4. Modelado de Datos

### A. Categorías Oficiales (Triangulación)
El sistema implementa una lógica de "Triangulación" para determinar el código oficial de competición (ej: C06) basado en 4 parámetros:
1.  **Modalidad:** (Formas, Combate, Armas, etc.)
2.  **Edad:** (Rangos específicos como "4-5 años", "18 años", "30+ años")
3.  **Cinturón:** (Niveles agrupados ej: "Púrpura - Azul - Verde")
4.  **Género:** (Masculino, Femenino, Mixto)

La base de datos de categorías reside en `constants.ts` bajo la constante `OFFICIAL_CATEGORIES`.

### B. Eventos y Contacto
La interfaz `Event` en `types.ts` ha sido extendida para incluir `contactInfo`:
```typescript
export interface EventContactInfo {
  promoterName: string;
  phone: string;
  email: string;
  website?: string;
  address: string;
}
```

## 5. Configuración de Diseño (Tailwind CSS)

La configuración de Tailwind es crítica para la identidad visual. Debe incluirse en el `tailwind.config` dentro del `index.html`.

### Paleta de Colores
*   `linamve-base`: `#0F0E17` (Fondo principal)
*   `linamve-primary`: `#231F46` (Azul profundo/Morado)
*   `linamve-secondary`: `#C85424` (Rojo Energía/Naranja quemado)
*   `linamve-surface`: `#2D2B55` (Superficies de tarjetas)
*   `linamve-accent`: `#FF8906` (Acentos brillantes)

## 6. Lógica de Componentes Clave

### Rankings.tsx (Algoritmo de Búsqueda)
El componente normaliza los valores de los filtros (dropdowns) para coincidir con los strings del CSV oficial (ej: convierte "4-5 Años" a "4 a 5 años") y busca coincidencias en `OFFICIAL_CATEGORIES`. Si encuentra una coincidencia exacta, muestra el código (C01-C207).

### Events.tsx (Despliegue de Info)
Cada tarjeta de evento incluye un botón o sección expandible para mostrar los datos del promotor (Teléfono, Email, Web) sin saturar la vista principal.

---
*Este documento garantiza la replicabilidad técnica del frontend de LINAMVE.*