import React, { useState } from 'react';
import { Calendar, MapPin, Tag, CheckCircle, Phone, Globe, Mail, User, Info } from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const Events: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'my' | 'past'>('all');
  const [expandedContact, setExpandedContact] = useState<string | null>(null);

  const filteredEvents = activeTab === 'all' 
    ? MOCK_EVENTS 
    : activeTab === 'my' 
      ? MOCK_EVENTS.filter(e => e.isRegistered) 
      : MOCK_EVENTS.filter(e => e.status === 'Closed');

  const toggleContact = (id: string) => {
      if (expandedContact === id) setExpandedContact(null);
      else setExpandedContact(id);
  };

  return (
    <div className="space-y-6 pt-4">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
         <div>
            <h1 className="text-3xl font-heading font-black text-white uppercase tracking-tighter">Eventos</h1>
            <p className="text-xs font-bold text-linamve-muted uppercase tracking-widest mt-1">Calendario Oficial 2024</p>
         </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 p-1 rounded-xl flex max-w-md border border-white/5">
        {['all', 'my', 'past'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wide rounded-lg transition-all ${
              activeTab === tab 
                ? 'bg-linamve-secondary text-white shadow-glow' 
                : 'text-gray-500 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab === 'all' ? 'Todos' : tab === 'my' ? 'Mis Eventos' : 'Pasados'}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => (
            <motion.div 
              key={evt.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl overflow-hidden group hover:border-linamve-secondary/30 transition-all duration-300 flex flex-col relative"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={evt.imageUrl} alt={evt.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-linamve-base via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                    {evt.status === 'Open' ? 'Abierto' : evt.status}
                </div>
              </div>
              
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-xl font-heading font-bold text-white leading-none mb-4 uppercase tracking-tight">
                  {evt.title}
                </h3>
                
                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-start text-xs font-medium text-gray-400">
                    <Calendar size={14} className="mr-2 text-linamve-secondary" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-start text-xs font-medium text-gray-400">
                    <MapPin size={14} className="mr-2 text-linamve-secondary" />
                    <span>{evt.location}</span>
                  </div>
                </div>

                {/* --- CONTACT INFO PANEL --- */}
                <div className="mb-4">
                    <button 
                        onClick={() => toggleContact(evt.id)}
                        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-linamve-accent hover:text-white transition-colors"
                    >
                        <Info size={14} /> 
                        {expandedContact === evt.id ? 'Ocultar Contacto' : 'Info / Contacto'}
                    </button>

                    <AnimatePresence>
                        {expandedContact === evt.id && evt.contactInfo && (
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="mt-3 bg-white/5 rounded-xl p-3 border border-white/5 text-xs space-y-2">
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <User size={12} className="text-linamve-secondary" />
                                        <span className="font-bold">{evt.contactInfo.promoterName}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <Phone size={12} />
                                        <span>{evt.contactInfo.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <Mail size={12} />
                                        <span>{evt.contactInfo.email}</span>
                                    </div>
                                    {evt.contactInfo.website && (
                                        <div className="flex items-center gap-2 text-linamve-accent">
                                            <Globe size={12} />
                                            <a href={`https://${evt.contactInfo.website}`} target="_blank" rel="noreferrer" className="hover:underline">{evt.contactInfo.website}</a>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <button 
                  disabled={evt.status === 'Closed' || evt.isRegistered}
                  className={`w-full py-3 rounded-xl font-heading font-bold text-sm tracking-wide uppercase transition-all transform active:scale-95 ${
                      evt.isRegistered 
                      ? 'bg-green-500/10 text-green-500 border border-green-500/20 cursor-default'
                      : evt.status === 'Closed'
                        ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                        : 'bg-linamve-secondary hover:bg-orange-600 text-white shadow-lg hover:shadow-glow'
                  }`}
                >
                  {evt.isRegistered ? 'INSCRITO' : evt.status === 'Closed' ? 'CERRADO' : 'REGISTRARSE'}
                </button>
              </div>
            </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Events;