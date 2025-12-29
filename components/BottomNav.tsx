import React from 'react';
import { Home, Trophy, Calendar, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Inicio', icon: Home },
    { path: '/rankings', label: 'Rankings', icon: Trophy },
    { path: '/events', label: 'Eventos', icon: Calendar },
    { path: '/profile', label: 'Perfil', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-linamve-surface/95 backdrop-blur-md border-t border-white/5 pb-safe md:hidden z-50">
      <div className="flex justify-around items-center h-20">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center w-full h-full relative group"
            >
              <div className={`p-1.5 rounded-xl transition-all duration-300 ${active ? 'bg-linamve-secondary text-white transform -translate-y-1 shadow-lg shadow-linamve-secondary/30' : 'text-gray-500 group-hover:text-gray-300'}`}>
                <Icon size={22} strokeWidth={active ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] mt-1 font-medium transition-colors ${active ? 'text-white' : 'text-gray-600'}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;