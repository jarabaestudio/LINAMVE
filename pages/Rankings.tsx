import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, Trophy, Search, Swords, AlertCircle, Tag, Info } from 'lucide-react';
import { MOCK_RANKINGS, MOCK_EVENTS, OFFICIAL_CATEGORIES } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { OfficialCategory } from '../types';

const Rankings: React.FC = () => {
  // 1. View Mode State
  const [viewMode, setViewMode] = useState<'national' | 'event'>('national');
  
  // 2. Filter States
  const [selectedEventId, setSelectedEventId] = useState<string>(MOCK_EVENTS[0].id); 
  const [modality, setModality] = useState('Combate');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Specific Category Filters
  const [gender, setGender] = useState('Masculino');
  const [ageCategory, setAgeCategory] = useState('16-17 Años'); 
  const [belt, setBelt] = useState('Marrón-Rojo'); 
  const [weight, setWeight] = useState('-60kg');

  // TRIANGULATION STATE
  const [officialCode, setOfficialCode] = useState<OfficialCategory | null>(null);

  // --- LOGIC: TRIANGULATION (Find Official Code) ---
  useEffect(() => {
    const found = OFFICIAL_CATEGORIES.find(cat => {
        // 1. Normalize Modality
        // App: "Combate" -> CSV: "Combate"
        // App: "Formas" -> CSV: "Formas Tradicionales"
        const modMatch = cat.modality.toLowerCase().includes(modality.toLowerCase().split(' ')[0]);

        // 2. Normalize Age
        // App: "4-5 Años" -> CSV: "4 a 5 años"
        const appAge = ageCategory.toLowerCase().replace('años', '').trim(); // "4-5"
        const csvAge = cat.ageDivision.toLowerCase().replace('años', '').replace(/ a /g, '-').trim(); // "4-5"
        // Simple string includes check or exact match
        const ageMatch = csvAge.includes(appAge) || appAge.includes(csvAge);

        // 3. Normalize Gender
        const genMatch = cat.gender === gender || cat.gender === 'Mixto';

        // 4. Normalize Belt
        // This is the hardest part due to grouping (e.g. "Púrpura - Azul - Verde")
        // We check if the selected belt is INSIDE the csv string
        const selectedBeltClean = belt.split('-')[0].toLowerCase(); // "marrón" from "Marrón-Rojo"
        const csvBeltClean = cat.beltLevel.toLowerCase();
        
        // Custom belt logic
        let beltMatch = false;
        if (csvBeltClean === 'todas' || csvBeltClean === 'libre') beltMatch = true;
        else if (csvBeltClean.includes(selectedBeltClean)) beltMatch = true;
        // Special case for "Amarillo en adelante"
        else if (csvBeltClean.includes('adelante') && belt !== 'Blanco') beltMatch = true;
        
        return modMatch && ageMatch && genMatch && beltMatch;
    });

    setOfficialCode(found || null);
  }, [modality, ageCategory, belt, gender]);


  // Helper: Calculate Age
  const getAge = (birthDateString: string) => {
    const today = new Date();
    const birthDate = new Date(birthDateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
  };

  // Helper: Check Age Range (Expanded for children)
  const checkAgeRange = (age: number, range: string) => {
    // Simple parser for "4-5", "16-17", etc.
    const parts = range.match(/(\d+)/g);
    if (!parts) return true;
    const min = parseInt(parts[0]);
    const max = parts.length > 1 ? parseInt(parts[1]) : 99;
    return age >= min && age <= max;
  };

  // Helper: Check Belt Grouping Logic
  const checkBelt = (athleteBelt: string, filterBelt: string) => {
      const b = athleteBelt.toLowerCase();
      if (filterBelt === 'Púrpura-Verde') return b.includes('púrpura') || b.includes('verde') || b.includes('azul');
      if (filterBelt === 'Marrón-Rojo') return b.includes('marrón') || b.includes('rojo');
      return b.includes(filterBelt.split('-')[0].toLowerCase());
  };

  // Filter Logic
  const getFilteredRankings = () => {
    let athletes = MOCK_RANKINGS;

    // A. Text Search
    if (searchTerm) {
        athletes = athletes.filter(athlete => 
            athlete.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
            athlete.lastName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // B. Demographic Filters
    athletes = athletes.filter(a => a.gender === (gender === 'Masculino' ? 'M' : 'F'));
    athletes = athletes.filter(a => checkAgeRange(getAge(a.birthDate), ageCategory));
    athletes = athletes.filter(a => checkBelt(a.belt, belt));
    
    // C. View Mode Logic
    if (viewMode === 'event') {
      return athletes.map(athlete => {
        const result = athlete.tournamentHistory.find(
            r => r.eventId === selectedEventId
        );
        return { ...athlete, eventResult: result };
      })
      .filter(a => a.eventResult !== undefined) 
      .sort((a, b) => (a.eventResult!.position - b.eventResult!.position));
    } else {
      return athletes.sort((a, b) => b.points - a.points);
    }
  };

  const filteredData = getFilteredRankings();

  return (
    <div className="space-y-6 pt-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
           <div className="flex items-center gap-2 mb-1">
             <Trophy className="text-linamve-secondary" size={28} />
             <h1 className="text-3xl md:text-5xl font-heading font-black text-white tracking-tighter uppercase drop-shadow-lg">
               Ranking LINAMVE
             </h1>
           </div>
           <div className="flex items-center gap-3">
             <div className="h-0.5 w-8 bg-linamve-secondary"></div>
             <p className="text-xs font-bold tracking-widest text-linamve-muted uppercase">
               Liga Nacional de Artes Marciales Venezuela
             </p>
           </div>
        </div>
      </div>

      {/* VIEW MODE TOGGLE */}
      <div className="bg-white/5 backdrop-blur-md p-1 rounded-xl flex shadow-lg border border-white/5 max-w-md w-full">
        <button
          onClick={() => setViewMode('national')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wide rounded-lg transition-all ${
            viewMode === 'national' ? 'bg-linamve-secondary text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Ranking Nacional
        </button>
        <button
          onClick={() => setViewMode('event')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wide rounded-lg transition-all ${
            viewMode === 'event' ? 'bg-linamve-secondary text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Resultados de Evento
        </button>
      </div>

      {/* EVENT SELECTOR (Only in Event Mode) */}
      <AnimatePresence>
        {viewMode === 'event' && (
            <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
            >
                <div className="relative">
                    <label className="text-[10px] font-bold text-linamve-secondary uppercase tracking-widest mb-1 block pl-1">Seleccionar Torneo</label>
                    <select 
                        value={selectedEventId}
                        onChange={(e) => setSelectedEventId(e.target.value)}
                        className="w-full appearance-none bg-linamve-primary border border-linamve-secondary/30 text-white py-4 px-4 pr-8 rounded-xl text-sm font-bold uppercase tracking-wide focus:outline-none focus:border-linamve-secondary shadow-lg"
                    >
                        {MOCK_EVENTS.map(evt => (
                            <option key={evt.id} value={evt.id}>{evt.title} ({evt.status})</option>
                        ))}
                    </select>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* FILTERS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
        {/* Modality */}
        <div className="relative md:col-span-1">
            <label className="text-[9px] text-gray-400 font-bold uppercase ml-2 mb-1 block">Modalidad</label>
            <select value={modality} onChange={(e) => setModality(e.target.value)} className="w-full appearance-none bg-linamve-surface/60 border border-white/20 text-white py-3 px-4 rounded-xl text-xs font-bold uppercase">
                  <option>Combate</option>
                  <option>Formas</option>
                  <option>Formas con Armas</option>
                  <option>Defensa Personal</option>
            </select>
        </div>
        {/* Gender */}
        <div className="relative">
             <label className="text-[9px] text-gray-400 font-bold uppercase ml-2 mb-1 block">Género</label>
             <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full appearance-none bg-linamve-surface/40 border border-white/10 text-white py-3 px-4 rounded-xl text-xs font-bold uppercase">
                    <option>Masculino</option>
                    <option>Femenino</option>
             </select>
        </div>
        {/* Age */}
        <div className="relative">
             <label className="text-[9px] text-gray-400 font-bold uppercase ml-2 mb-1 block">Edad</label>
             <select value={ageCategory} onChange={(e) => setAgeCategory(e.target.value)} className="w-full appearance-none bg-linamve-surface/40 border border-white/10 text-white py-3 px-4 rounded-xl text-xs font-bold uppercase">
                    <option>4-5 Años</option>
                    <option>6-7 Años</option>
                    <option>8-9 Años</option>
                    <option>10-11 Años</option>
                    <option>12-13 Años</option>
                    <option>14-15 Años</option>
                    <option>16-17 Años</option>
                    <option>Adulto (18-29)</option>
                    <option>Senior (30+)</option>
             </select>
        </div>
        {/* Belt */}
        <div className="relative">
             <label className="text-[9px] text-gray-400 font-bold uppercase ml-2 mb-1 block">Cinturón</label>
             <select value={belt} onChange={(e) => setBelt(e.target.value)} className="w-full appearance-none bg-linamve-surface/40 border border-white/10 text-white py-3 px-4 rounded-xl text-xs font-bold uppercase">
                    <option>Blanco</option>
                    <option>Amarillo</option>
                    <option>Naranja</option>
                    <option>Púrpura-Verde</option>
                    <option>Azul</option>
                    <option>Marrón-Rojo</option>
                    <option>Negro</option>
             </select>
        </div>
        {/* Weight */}
        <div className="relative">
             <label className="text-[9px] text-gray-400 font-bold uppercase ml-2 mb-1 block">Peso</label>
             <select value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full appearance-none bg-linamve-surface/40 border border-white/10 text-white py-3 px-4 rounded-xl text-xs font-bold uppercase">
                    <option>-60kg</option>
                    <option>-75kg</option>
                    <option>+80kg</option>
                    <option>Absoluto</option>
             </select>
        </div>
      </div>

      {/* --- OFFICIAL CODE CARD --- */}
      <AnimatePresence>
          {officialCode ? (
             <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-gradient-to-r from-linamve-primary to-linamve-surface border border-linamve-secondary/50 rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-linamve-secondary/10 relative overflow-hidden"
             >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-linamve-secondary/20 rounded-full blur-2xl"></div>
                
                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 bg-linamve-secondary text-white rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
                        <Tag size={24} />
                    </div>
                    <div>
                        <h3 className="text-white font-heading font-black text-2xl leading-none">{officialCode.code}</h3>
                        <p className="text-[10px] text-gray-300 font-bold uppercase tracking-wide">Código Oficial de Categoría</p>
                    </div>
                </div>

                <div className="text-right hidden sm:block relative z-10">
                    <p className="text-xs text-gray-400 font-medium">{officialCode.modality}</p>
                    <p className="text-xs text-white font-bold">{officialCode.ageDivision} • {officialCode.beltLevel}</p>
                </div>
             </motion.div>
          ) : (
            <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl p-3 flex items-center gap-3">
                <Info size={20} className="text-gray-500"/>
                <p className="text-xs text-gray-500 font-medium">No se encontró un código oficial exacto para esta combinación.</p>
            </div>
          )}
      </AnimatePresence>

      {/* RESULTS LIST */}
      <div className="space-y-3 pb-20">
        {filteredData.length === 0 ? (
            <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10">
                <AlertCircle className="mx-auto text-gray-600 mb-2" size={32} />
                <p className="text-gray-400 font-bold uppercase tracking-wide text-sm">No hay atletas registrados</p>
            </div>
        ) : (
            filteredData.map((athlete, index) => {
            const displayRank = viewMode === 'event' ? (athlete as any).eventResult.position : index + 1;
            
            let rankBadgeClass = "bg-white/5 text-gray-500 border-white/5";
            if (displayRank === 1) rankBadgeClass = "bg-yellow-500/20 text-yellow-500 border-yellow-500/50";
            if (displayRank === 2) rankBadgeClass = "bg-gray-400/20 text-gray-300 border-gray-400/50";
            if (displayRank === 3) rankBadgeClass = "bg-orange-600/20 text-orange-500 border-orange-600/50";

            return (
                <div key={athlete.id} className="glass p-3 rounded-2xl flex items-center hover:bg-white/10 transition-colors">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-heading font-bold text-lg mr-4 border ${rankBadgeClass} flex-shrink-0`}>
                        {displayRank}
                    </div>
                    <img src={athlete.avatarUrl} alt={athlete.firstName} className="w-12 h-12 rounded-full object-cover border-2 border-white/10 mr-4 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-bold text-white text-base tracking-wide uppercase truncate">{athlete.firstName} {athlete.lastName}</h3>
                        <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase truncate">
                             {athlete.team}
                        </div>
                    </div>
                    <div className="text-right px-2 flex-shrink-0">
                        <span className="block font-heading font-black text-xl text-white tracking-tighter">
                            {viewMode === 'event' ? (athlete as any).eventResult.pointsEarned : athlete.points}
                        </span>
                        <span className="text-[9px] text-linamve-secondary font-bold uppercase tracking-widest">PTS</span>
                    </div>
                </div>
            );
            })
        )}
      </div>
    </div>
  );
};

export default Rankings;