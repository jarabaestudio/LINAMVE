import React from 'react';
import { motion } from 'framer-motion';
import { CURRENT_USER } from '../constants';
import { BentoGrid } from '../components/BentoGrid';
import { ArrowRight, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen text-white overflow-x-hidden -mt-24 pt-24"> 
      {/* Negative margin to pull content behind the transparent nav */}
      
      {/* HERO SECTION - Updated for Combat Feel */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden mb-8">
        
        {/* Dynamic Background Layer */}
        <div className="absolute inset-0 z-0 bg-black">
           {/* Image with Slow Zoom Animation (Ken Burns Effect) */}
           <img 
              src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay animate-slow-zoom" 
              alt="Martial Arts Combat"
           />
           
           {/* Gradient Overlays for Depth */}
           <div className="absolute inset-0 bg-gradient-to-b from-linamve-base/30 via-transparent to-linamve-base" />
           <div className="absolute inset-0 bg-gradient-to-r from-linamve-base/80 via-transparent to-linamve-base/80" />
           
           {/* Animated "Energy/Fire" Blobs */}
           <div className="absolute top-1/4 -left-20 w-96 h-96 bg-linamve-secondary/30 rounded-full blur-[100px] animate-blob mix-blend-screen"></div>
           <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-screen"></div>
           
           {/* Mesh Pattern Overlay */}
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center mt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 1, ease: "easeOut" }}
          >
              {/* Contexto Institucional */}
              <div className="inline-flex items-center gap-3 bg-black/40 border border-orange-500/30 rounded-full px-5 py-2 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(200,84,36,0.2)]">
                <Flame size={14} className="text-linamve-secondary animate-pulse" />
                <span className="text-[11px] md:text-xs font-bold tracking-[0.2em] text-gray-200 uppercase font-sans">
                  Liga Nacional de Artes Marciales Venezuela
                </span>
              </div>
              
              {/* Título de Marca - Combat Style */}
              <h1 className="text-7xl md:text-[9rem] lg:text-[11rem] font-heading font-black tracking-tighter mb-2 leading-[0.8] text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-2xl uppercase italic">
                FORJA TU <span className="text-stroke-white text-transparent bg-clip-text bg-gradient-to-r from-linamve-secondary to-linamve-accent">LEYENDA</span>
              </h1>

              {/* Subtítulo Funcional */}
              <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="h-[2px] w-12 md:w-24 bg-gradient-to-r from-transparent to-linamve-secondary"></div>
                  <h2 className="text-xl md:text-3xl font-heading font-medium text-gray-200 tracking-[0.2em] uppercase shadow-black drop-shadow-lg">
                    Donde la disciplina se hace victoria
                  </h2>
                  <div className="h-[2px] w-12 md:w-24 bg-gradient-to-l from-transparent to-linamve-secondary"></div>
              </div>
              
              {/* Descripción Inspiradora */}
              <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
                Tu centro de comando para la alta competencia. Gestiona tu carrera, domina el ranking y deja tu huella en la historia marcial.
                <br className="mt-2" />
                <span className="text-white font-semibold text-xl">El tatami te espera, {CURRENT_USER.firstName}.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                 <Link to="/events" className="px-10 py-4 bg-linamve-secondary text-white rounded-sm font-heading font-bold text-2xl tracking-wider hover:bg-orange-700 hover:scale-105 transition-all shadow-[0_0_30px_rgba(200,84,36,0.4)] flex items-center justify-center gap-3 uppercase border-b-4 border-orange-900 group">
                    Explorar Torneos <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform"/>
                 </Link>
                 <Link to="/profile" className="px-10 py-4 bg-white/5 text-white border border-white/20 rounded-sm font-heading font-bold text-2xl tracking-wider hover:bg-white/10 transition-all backdrop-blur-md hover:scale-105 uppercase hover:border-white/40">
                    Mi Trayectoria
                 </Link>
              </div>
          </motion.div>
        </div>
      </section>

      {/* BENTO GRID (Contenido) */}
      <div className="relative z-20 px-4 max-w-7xl mx-auto pb-24">
         <BentoGrid />
         
         {/* CTA SECTION (Separación Atletas) */}
        <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 py-12 px-6 md:px-12 bg-gradient-to-r from-linamve-secondary/90 to-orange-800/90 backdrop-blur-md border border-white/10 rounded-xl relative overflow-hidden shadow-2xl group"
        >
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
                <h2 className="text-4xl font-heading font-bold tracking-tight text-white mb-2 uppercase">¿Listo para el siguiente nivel?</h2>
                <p className="text-white/90 text-sm md:text-base max-w-md font-medium">Actualiza tu perfil y asegúrate de cumplir los requisitos para el Campeonato Nacional.</p>
            </div>
            <button className="px-8 py-3 bg-white text-linamve-secondary font-heading font-bold text-xl tracking-wide rounded-sm shadow-xl hover:bg-gray-100 transition-transform hover:scale-105 whitespace-nowrap uppercase">
                Ver Requisitos
            </button>
            </div>
        </motion.section>
      </div>

    </div>
  );
};

export default Home;