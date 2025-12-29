import { Athlete, Event, Achievement, ForumPost, OfficialCategory } from './types';

// --- OFFICIAL CATEGORY DATABASE ---
// (Showing subset for demo, normally this includes all 207 items)
export const OFFICIAL_CATEGORIES: OfficialCategory[] = [
  { code: "C01", modality: "Atletas Especiales 1", ageDivision: "Hasta 15 años", beltLevel: "Todas", gender: "Mixto" },
  { code: "C02", modality: "Atletas Especiales 2", ageDivision: "Mayores 16 años", beltLevel: "Todas", gender: "Mixto" },
  { code: "C05", modality: "Formas Tradicionales", ageDivision: "4 a 5 años", beltLevel: "Blanco", gender: "Masculino" },
  { code: "C06", modality: "Formas Tradicionales", ageDivision: "4 a 5 años", beltLevel: "Amarillo en adelante", gender: "Masculino" },
  { code: "C44", modality: "Formas Tradicionales", ageDivision: "16 a 17 años", beltLevel: "Marrón - Negro", gender: "Masculino" },
  { code: "C100", modality: "Combate", ageDivision: "16 a 17 años", beltLevel: "Marrón - Negro", gender: "Masculino" },
  // ... (Full list would be populated here)
];

// --- MOCK DATA ---

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Campeonato Nacional Apertura 2024',
    date: '15 Mar, 2024',
    location: 'Caracas, Distrito Capital',
    discipline: ['Combate', 'Formas'],
    status: 'Upcoming',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2000&auto=format&fit=crop',
    isRegistered: true,
    contactInfo: {
        promoterName: 'Master Luis Rojas',
        phone: '+58 414-1234567',
        email: 'contacto@linamve.com',
        website: 'www.linamve.org',
        address: 'Gimnasio Papá Carrillo, Parque Miranda'
    }
  },
  {
    id: '2',
    title: 'Copa Regional de Aragua',
    date: '20 Abr, 2024',
    location: 'Maracay, Aragua',
    discipline: ['Combate'],
    status: 'Open',
    imageUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=2000&auto=format&fit=crop',
    isRegistered: false,
    contactInfo: {
        promoterName: 'Sensei Pedro Perez',
        phone: '+58 412-9876543',
        email: 'aragua@linamve.com',
        address: 'Coliseo El Limón'
    }
  },
  {
    id: '3',
    title: 'Torneo de Maestros',
    date: '10 Feb, 2024',
    location: 'Valencia, Carabobo',
    discipline: ['Formas', 'Armas'],
    status: 'Closed',
    imageUrl: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2000&auto=format&fit=crop',
    isRegistered: true,
    contactInfo: {
        promoterName: 'Grand Master Wu',
        phone: '+58 424-5555555',
        email: 'maestros@evento.com',
        address: 'Forum de Valencia'
    }
  },
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: '1',
    title: 'Copa Navidad 2023',
    description: '1er Lugar en Combate',
    category: 'Adulto -75kg',
    position: 1,
    date: '12 Dic, 2023',
    points: 100,
    iconType: 'medal',
  },
  {
    id: '2',
    title: 'Campeonato Estadal Miranda',
    description: '2do Lugar en Formas',
    category: 'Cinturón Negro',
    position: 2,
    date: '05 Nov, 2023',
    points: 75,
    iconType: 'medal',
  },
  {
    id: '3',
    title: 'Open de Caracas',
    description: '3er Lugar en Armas',
    category: 'Cinturón Negro',
    position: 3,
    date: '15 Oct, 2023',
    points: 50,
    iconType: 'trophy',
  }
];

export const MOCK_FORUM: ForumPost[] = [
  {
    id: '1',
    author: 'Sensei Carlos',
    avatarUrl: 'https://i.pravatar.cc/150?u=carlos',
    timeAgo: '2h',
    title: 'Mejores estrategias para combate por puntos',
    preview: 'He estado analizando los últimos torneos y creo que el control de distancia es clave...',
    likes: 24,
    comments: 5,
  },
  {
    id: '2',
    author: 'Maria Rodriguez',
    avatarUrl: 'https://i.pravatar.cc/150?u=maria',
    timeAgo: '5h',
    title: 'Duda sobre el reglamento de formas con armas',
    preview: '¿Alguien sabe si las armas de madera están permitidas en la categoría juvenil?',
    likes: 12,
    comments: 8,
  },
];

export const CURRENT_USER: Athlete = {
  id: 'u1',
  firstName: 'Alejandro',
  lastName: 'Vargas',
  email: 'alejandro@example.com',
  team: 'Dragones de Miranda',
  school: 'Dojo Kaizen',
  belt: 'Negro',
  points: 1250,
  rank: 5,
  avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
  gender: 'M',
  birthDate: '1995-06-15',
  location: {
    state: 'Miranda',
    municipality: 'Chacao',
  },
  categoryRankings: [
    { category: 'Combate Adulto -75kg', rank: 3 },
    { category: 'Formas Tradicionales', rank: 7 },
  ],
  tournamentHistory: [
    {
      eventId: '3',
      eventName: 'Torneo de Maestros',
      modality: 'Combate',
      category: 'Adulto -75kg',
      position: 1,
      pointsEarned: 100,
    },
    {
      eventId: '3',
      eventName: 'Torneo de Maestros',
      modality: 'Formas',
      category: 'Cinturón Negro',
      position: 3,
      pointsEarned: 60,
    }
  ],
  physical: {
    height: 178,
    weight: 74,
  },
  stats: {
    wins: 45,
    losses: 12,
    draws: 3,
    pointsScored: 210,
    pointsConceded: 85,
  },
};

export const MOCK_RANKINGS: Athlete[] = [
    CURRENT_USER,
    {
        id: 'u2',
        firstName: 'Daniel',
        lastName: 'Pérez',
        email: 'daniel@example.com',
        team: 'Tigres de Aragua',
        school: 'Academia Marcial',
        belt: 'Negro',
        points: 1450,
        rank: 1,
        avatarUrl: 'https://i.pravatar.cc/150?u=daniel',
        gender: 'M',
        birthDate: '1992-03-10',
        location: { state: 'Aragua', municipality: 'Girardot' },
        categoryRankings: [{ category: 'Combate Adulto -75kg', rank: 1 }],
        tournamentHistory: [],
        physical: { height: 180, weight: 75 },
        stats: { wins: 50, losses: 5, draws: 1, pointsScored: 250, pointsConceded: 60 },
    },
    {
        id: 'u3',
        firstName: 'Sofia',
        lastName: 'Mendez',
        email: 'sofia@example.com',
        team: 'Guerreros de Carabobo',
        school: 'Dojo Zen',
        belt: 'Negro',
        points: 1380,
        rank: 2,
        avatarUrl: 'https://i.pravatar.cc/150?u=sofia',
        gender: 'F',
        birthDate: '1998-11-22',
        location: { state: 'Carabobo', municipality: 'Valencia' },
        categoryRankings: [{ category: 'Formas Tradicionales', rank: 1 }],
        tournamentHistory: [],
        physical: { height: 165, weight: 55 },
        stats: { wins: 40, losses: 8, draws: 2, pointsScored: 180, pointsConceded: 70 },
    },
    {
        id: 'u4',
        firstName: 'Miguel',
        lastName: 'Rodriguez',
        email: 'miguel@example.com',
        team: 'Leones del Caracas',
        school: 'Escuela Central',
        belt: 'Negro',
        points: 1300,
        rank: 3,
        avatarUrl: 'https://i.pravatar.cc/150?u=miguel',
        gender: 'M',
        birthDate: '1990-07-05',
        location: { state: 'Distrito Capital', municipality: 'Libertador' },
        categoryRankings: [{ category: 'Combate Adulto -80kg', rank: 1 }],
        tournamentHistory: [],
        physical: { height: 185, weight: 82 },
        stats: { wins: 38, losses: 10, draws: 4, pointsScored: 190, pointsConceded: 90 },
    },
    {
        id: 'u5',
        firstName: 'Ana',
        lastName: 'Gomez',
        email: 'ana@example.com',
        team: 'Tiburones de La Guaira',
        school: 'Dojo Marino',
        belt: 'Marrón',
        points: 1280,
        rank: 4,
        avatarUrl: 'https://i.pravatar.cc/150?u=ana',
        gender: 'F',
        birthDate: '2000-01-15',
        location: { state: 'La Guaira', municipality: 'Vargas' },
        categoryRankings: [{ category: 'Formas Tradicionales', rank: 2 }],
        tournamentHistory: [],
        physical: { height: 160, weight: 52 },
        stats: { wins: 35, losses: 12, draws: 1, pointsScored: 160, pointsConceded: 80 },
    },
];