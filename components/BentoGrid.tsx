import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Trophy, ChevronRight, Star, ArrowUpRight, Zap, Activity, MessageSquare } from 'lucide-react';
import { MOCK_EVENTS, MOCK_RANKINGS, CURRENT_USER, MOCK_ACHIEVEMENTS, MOCK_FORUM } from '../constants';
import { Link } from 'react-router-dom';

interface BentoItemProps {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
}

const BentoItem = ({ children, className = "", delay = 0 }: BentoItemProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, type: "spring", stiffness: 100 }}
    className={`glass rounded-3xl overflow-hidden hover:border-linamve-secondary/30 transition-all duration-300 group ${className}`}
  >
    {children}
  </motion.div>
);

export const BentoGrid = () => {
  const featuredEvent = MOCK_EVENTS[0]; // Assume first event is featured

  return (
    <section className="py-8 w-full">
      <div className="flex justify-between items-end mb-6 px-2">
        <div>
          <h2 className="text-2xl md:text-4xl font-heading font-black text-white mb-1 uppercase tracking-tighter">Panel de Control</h2>
          <p className="text-linamve-muted text-xs font-bold uppercase tracking-widest">Resumen de actividad</p>
        </div>
        <Link to="/events" className="text-linamve-secondary hover:text-white transition-colors flex items-center gap-1 font-bold text-xs uppercase tracking-wide">
          Ver todo <ChevronRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 auto-rows-min">
        
        {/* 1. EVENTO PRINCIPAL (Grande - Ocupa 2x2 en Desktop) */}
        <BentoItem className="md:col-span-2 md:row-span-2 relative cursor-pointer min-h-[300px]">
          <div className="absolute inset-0">
            <img 
              src={featuredEvent.imageUrl}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
              alt="Evento Principal"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-linamve-base via-linamve-base/40 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full z-10">
            <span className="inline-block px-3 py-1 bg-linamve-secondary text-white text-[9px] font-bold uppercase tracking-widest rounded-full mb-3 shadow-lg shadow-orange-900/50 animate-pulse border border-white/20">
              Próximo Torneo
            </span>
            <h3 className="text-2xl md:text-3xl font-heading font-black text-white mb-2 leading-none uppercase tracking-tight">
              {featuredEvent.title}
            </h3>
            <div className="flex items-center gap-4 text-gray-300 text-xs font-medium mb-4 uppercase tracking-wide">
              <span className="flex items-center gap-1"><Calendar size={14} className="text-linamve-secondary"/> {featuredEvent.date}</span>
              <span className="flex items-center gap-1"><MapPinIcon size={14} className="text-linamve-secondary"/> {featuredEvent.location}</span>
            </div>
            <Link to="/events" className="w-full md:w-auto bg-white text-linamve-primary px-6 py-2.5 rounded-full font-heading font-bold uppercase tracking-wide hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-xs shadow-lg">
              Ver Detalles <ArrowUpRight size={14} />
            </Link>
          </div>
        </BentoItem>

        {/* 2. RANKING PODIO (Vertical - Ocupa 1x2 en Desktop) */}
        <BentoItem className="md:col-span-1 md:row-span-2 bg-gradient-to-b from-[#1e1b3c] to-linamve-primary p-5 flex flex-col min-h-[300px]" delay={0.1}>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-heading font-bold text-white flex items-center gap-2 text-sm uppercase tracking-tight">
              <Trophy className="text-yellow-500" size={16} /> Top Ranking
            </h4>
            <Link to="/rankings" className="text-[10px] font-bold uppercase text-linamve-muted hover:text-white">Ver tabla</Link>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar">
            {MOCK_RANKINGS.slice(0, 5).map((atleta, index) => (
              <div key={atleta.id} className={`flex items-center gap-3 p-2 rounded-xl transition-colors cursor-pointer group/item ${index === 0 ? 'bg-white/10 border border-yellow-500/30' : 'hover:bg-white/5 border border-transparent'}`}>
                <div className="relative w-10 h-10 flex-shrink-0">
                   <img src={atleta.avatarUrl} alt="Atleta" className="w-full h-full rounded-full object-cover border border-white/10" />
                   {index < 3 && (
                       <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-black border border-white ${index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-gray-300' : 'bg-orange-400'}`}>
                           {index + 1}
                       </div>
                   )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-bold uppercase tracking-wide truncate transition-colors ${index === 0 ? 'text-white' : 'text-gray-300 group-hover/item:text-linamve-secondary'}`}>
                      {atleta.firstName} {atleta.lastName}
                  </p>
                  <p className="text-[9px] font-bold text-gray-500">{atleta.points} PTS</p>
                </div>
              </div>
            ))}
          </div>
        </BentoItem>

        {/* 3. STATS (Cuadrado Pequeño) */}
        <BentoItem className="bg-linamve-primary p-5 flex flex-col justify-between" delay={0.2}>
            <div className="flex justify-between items-start">
                <div className="p-2 bg-white/5 rounded-xl text-linamve-secondary border border-white/5">
                    <Activity size={20} />
                </div>
                <span className="text-[9px] font-black text-linamve-muted uppercase tracking-widest">Ranking Global</span>
            </div>
            <div>
                <span className="text-4xl font-heading font-black text-white block mt-2 tracking-tighter">#{CURRENT_USER.rank}</span>
                <span className="text-[10px] text-linamve-muted uppercase font-bold tracking-wider">{CURRENT_USER.categoryRankings[0]?.category}</span>
            </div>
        </BentoItem>

        {/* 4. STATS (Cuadrado Pequeño) */}
        <BentoItem className="bg-linamve-primary p-5 flex flex-col justify-between" delay={0.3}>
            <div className="flex justify-between items-start">
                <div className="p-2 bg-white/5 rounded-xl text-yellow-500 border border-white/5">
                    <Zap size={20} />
                </div>
                <span className="text-[9px] font-black text-linamve-muted uppercase tracking-widest">Puntos 2024</span>
            </div>
            <div>
                <span className="text-4xl font-heading font-black text-white block mt-2 tracking-tighter">{CURRENT_USER.points}</span>
                <span className="text-[10px] text-linamve-muted uppercase font-bold tracking-wider">Acumulados</span>
            </div>
        </BentoItem>

        {/* 5. FORUM/COMMUNITY (Horizontal Largo) */}
        <BentoItem className="md:col-span-2 bg-white/5 p-5 flex flex-col justify-center" delay={0.4}>
             <div className="flex items-center gap-2 mb-3">
                 <MessageSquare size={16} className="text-linamve-secondary"/>
                 <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wide">Discusión Reciente</h4>
             </div>
             {MOCK_FORUM.slice(0,1).map(post => (
                 <div key={post.id}>
                     <p className="text-white font-medium text-sm line-clamp-1 hover:text-linamve-secondary transition-colors cursor-pointer italic">"{post.title}"</p>
                     <p className="text-xs text-gray-400 mt-1 line-clamp-1">{post.preview}</p>
                     <div className="flex items-center gap-2 mt-3">
                         <img src={post.avatarUrl} className="w-5 h-5 rounded-full border border-white/10"/>
                         <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Por {post.author} • {post.timeAgo}</span>
                     </div>
                 </div>
             ))}
        </BentoItem>

         {/* 6. ACHIEVEMENTS (Horizontal Largo) */}
         <BentoItem className="md:col-span-2 bg-gradient-to-r from-white/5 to-white/10 p-5 relative overflow-hidden" delay={0.5}>
             <div className="absolute -right-6 -bottom-6 text-white/5 rotate-12">
                <Star size={100} />
             </div>
             <div className="relative z-10">
                 <h4 className="font-heading font-bold text-white text-sm mb-3 uppercase tracking-wide">Último Logro</h4>
                 {MOCK_ACHIEVEMENTS.slice(0,1).map(ach => (
                     <div key={ach.id} className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-black shadow-lg shadow-orange-500/20">
                             <Trophy size={18} />
                         </div>
                         <div>
                             <p className="text-white font-bold text-sm uppercase tracking-tight">{ach.title}</p>
                             <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">{ach.description}</p>
                         </div>
                     </div>
                 ))}
             </div>
        </BentoItem>

      </div>
    </section>
  );
};

// Helper Icon
const MapPinIcon = ({size, className}: {size: number, className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);