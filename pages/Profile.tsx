import React from 'react';
import { CURRENT_USER, MOCK_ACHIEVEMENTS } from '../constants';
import { Settings, Shield, Award, MapPin, Trophy, Ruler, Scale, Users, Swords, Target, ShieldAlert, Medal, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { name: 'ENE', points: 400 },
  { name: 'FEB', points: 600 },
  { name: 'MAR', points: 750 },
  { name: 'ABR', points: 900 },
  { name: 'MAY', points: 1100 },
  { name: 'JUN', points: 1250 },
];

const Profile: React.FC = () => {
  
  // Fórmula: Average = (Puntos a Favor - Puntos en Contra) / Total Peleas
  const totalFights = CURRENT_USER.stats.wins + CURRENT_USER.stats.losses + CURRENT_USER.stats.draws;
  const netPoints = CURRENT_USER.stats.pointsScored - CURRENT_USER.stats.pointsConceded;
  const average = totalFights > 0 ? (netPoints / totalFights).toFixed(2) : "0.00";

  const age = new Date().getFullYear() - new Date(CURRENT_USER.birthDate).getFullYear();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 pt-4"
    >
      
      {/* 1. Header Reformulado */}
      <div className="relative glass rounded-3xl overflow-hidden group">
        <div className="h-32 bg-gradient-to-r from-linamve-primary via-[#1a1635] to-linamve-base opacity-90">
             {/* Abstract Pattern */}
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        
        <div className="px-6 pb-6 relative z-10">
          <div className="flex justify-between items-end -mt-12 mb-4">
             <div className="relative">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-[#1A1635] shadow-2xl relative group-hover:scale-105 transition-transform duration-500">
                    <img 
                        src={CURRENT_USER.avatarUrl} 
                        alt="Profile" 
                        className="w-full h-full object-cover" 
                    />
                </div>
             </div>
             <button className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors text-white backdrop-blur-sm">
                 <Settings size={20} />
             </button>
          </div>
          
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-heading font-black text-white uppercase tracking-tight mb-2">
                {CURRENT_USER.firstName} {CURRENT_USER.lastName}
            </h1>
            
            {/* Detalles Específicos Solicitados */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start items-center">
                 <div className="flex items-center gap-2 bg-linamve-secondary/20 border border-linamve-secondary/50 px-3 py-1.5 rounded-lg">
                    <Award size={14} className="text-linamve-secondary"/>
                    <span className="text-xs font-bold text-white uppercase tracking-wider">{CURRENT_USER.belt}</span>
                 </div>

                 <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                    <Shield size={14} className="text-gray-400"/>
                    <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">{CURRENT_USER.school}</span>
                 </div>

                 <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                    <Users size={14} className="text-gray-400"/>
                    <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">{CURRENT_USER.team}</span>
                 </div>

                 <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                    <MapPin size={14} className="text-gray-400"/>
                    <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">{CURRENT_USER.location.state}</span>
                 </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COL 1: Estadísticas Físicas */}
        <div className="glass rounded-2xl p-6 lg:col-span-1 h-full flex flex-col justify-center">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6 flex items-center gap-2 border-b border-white/10 pb-2">
                <ActivityIcon /> Estadísticas Físicas
            </h3>
            <div className="space-y-6">
                <div className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 text-gray-400">
                        <div className="p-2 bg-white/5 rounded-lg"><Ruler size={18} /></div>
                        <span className="text-xs font-bold uppercase tracking-wide">Altura</span>
                    </div>
                    <span className="text-xl font-heading font-black text-white">{CURRENT_USER.physical.height} <span className="text-xs text-gray-500 font-sans font-medium">CM</span></span>
                </div>
                <div className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 text-gray-400">
                        <div className="p-2 bg-white/5 rounded-lg"><Scale size={18} /></div>
                        <span className="text-xs font-bold uppercase tracking-wide">Peso</span>
                    </div>
                    <span className="text-xl font-heading font-black text-white">{CURRENT_USER.physical.weight} <span className="text-xs text-gray-500 font-sans font-medium">KG</span></span>
                </div>
                <div className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 text-gray-400">
                        <div className="p-2 bg-white/5 rounded-lg"><Users size={18} /></div>
                        <span className="text-xs font-bold uppercase tracking-wide">Edad</span>
                    </div>
                    <span className="text-xl font-heading font-black text-white">{age} <span className="text-xs text-gray-500 font-sans font-medium">AÑOS</span></span>
                </div>
            </div>
        </div>

        {/* COL 2 & 3: Info Deportiva */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Sección: Rankings por Categoría */}
            <div className="glass rounded-2xl p-6">
                 <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Trophy size={16} className="text-yellow-500"/> Clasificación por Categoría
                 </h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CURRENT_USER.categoryRankings.map((cr, idx) => (
                        <div key={idx} className="bg-white/5 rounded-xl p-4 flex justify-between items-center border border-white/5 hover:border-linamve-secondary/30 transition-colors">
                            <span className="text-xs font-bold text-gray-300 uppercase tracking-wide">{cr.category}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-gray-500 font-bold uppercase">RANK</span>
                                <span className={`text-2xl font-heading font-black ${cr.rank <= 3 ? 'text-yellow-500' : 'text-white'}`}>#{cr.rank}</span>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>

            {/* Sección: Rendimiento de Combate (Con Formula Average) */}
            <div className="glass rounded-2xl p-6">
                <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-2">
                    <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                        <Swords size={16} className="text-linamve-secondary"/> Rendimiento de Combate
                    </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Victorias */}
                    <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                        <span className="block text-2xl font-heading font-black text-white">{CURRENT_USER.stats.wins}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Victorias</span>
                    </div>
                    
                    {/* Ofensiva (Puntos A Favor) */}
                    <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                        <span className="block text-2xl font-heading font-black text-linamve-accent">{CURRENT_USER.stats.pointsScored}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest flex items-center justify-center gap-1"><Target size={10}/> Ofensiva</span>
                    </div>
                    
                    {/* Defensiva (Puntos En Contra) */}
                    <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                        <span className="block text-2xl font-heading font-black text-red-400">{CURRENT_USER.stats.pointsConceded}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest flex items-center justify-center gap-1"><ShieldAlert size={10}/> Defensiva</span>
                    </div>

                    {/* AVERAGE (La Fórmula) */}
                    <div className="bg-gradient-to-br from-linamve-secondary/20 to-linamve-secondary/5 rounded-xl p-3 text-center border border-linamve-secondary/30 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-linamve-secondary/10 blur-xl group-hover:bg-linamve-secondary/20 transition-colors"></div>
                        <span className="block text-3xl font-heading font-black text-white relative z-10">{average}</span>
                        <span className="text-[9px] font-bold text-linamve-secondary uppercase tracking-widest relative z-10">Average</span>
                    </div>
                </div>
                <p className="text-[9px] text-gray-500 mt-3 text-center italic">* Average = (Ofensiva - Defensiva) / Total de Peleas</p>
            </div>
        </div>

      </div>

      {/* Evolución de Puntos */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
            <ActivityIcon /> Evolución de Puntos
        </h3>
        <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fill: '#6B7280', fontWeight: 'bold'}} 
                        dy={10}
                    />
                    <YAxis hide />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: '#1E1B3C', 
                            borderRadius: '12px', 
                            border: '1px solid rgba(255,255,255,0.1)', 
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            color: '#fff'
                        }}
                        itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}
                        cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="points" 
                        stroke="#C85424" 
                        strokeWidth={4} 
                        dot={{ r: 4, fill: '#1E1B3C', stroke: '#C85424', strokeWidth: 2 }} 
                        activeDot={{ r: 6, fill: '#C85424', stroke: '#fff', strokeWidth: 2 }} 
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Historial de Torneos */}
      <div className="glass rounded-2xl overflow-hidden">
          <div className="flex border-b border-white/5">
              <button className="flex-1 py-4 text-xs font-bold uppercase tracking-wider text-white border-b-2 border-linamve-secondary bg-white/5">
                  Historial de Torneos
              </button>
          </div>
          <div className="divide-y divide-white/5">
              {MOCK_ACHIEVEMENTS.map((item, idx) => {
                  // Lógica visual para la posición
                  let posColor = "text-gray-400";
                  if(item.position === 1) posColor = "text-yellow-500";
                  if(item.position === 2) posColor = "text-gray-300";
                  if(item.position === 3) posColor = "text-orange-500";

                  return (
                    <div key={idx} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex flex-col items-center justify-center border border-white/10 shrink-0">
                                <span className={`text-xl font-heading font-black ${posColor}`}>#{item.position}</span>
                                <span className="text-[8px] font-bold text-gray-500 uppercase">Lugar</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-white uppercase tracking-wide group-hover:text-linamve-secondary transition-colors">{item.title}</h4>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                                    <span className="text-[10px] text-linamve-accent font-bold uppercase tracking-wider">{item.category}</span>
                                    <span className="text-[10px] text-gray-500 font-medium hidden sm:block">•</span>
                                    <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">{item.date}</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right pl-2">
                            <span className="block text-sm font-bold text-white">+{item.points}</span>
                            <span className="text-[9px] text-gray-500 uppercase tracking-widest">PTS</span>
                        </div>
                    </div>
                  )
              })}
          </div>
      </div>
    </motion.div>
  );
};

const ActivityIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-linamve-secondary"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
)

export default Profile;