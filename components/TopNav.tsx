import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Bell } from 'lucide-react';
import { CURRENT_USER } from '../constants';
import { Logo } from './Logo';

const TopNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/rankings', label: 'Rankings' },
    { path: '/events', label: 'Eventos' },
    { path: '/profile', label: 'Perfil' },
  ];

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
            className={`rounded-2xl flex items-center justify-between h-16 px-4 transition-all duration-300 ${
                scrolled 
                ? 'bg-linamve-primary/90 backdrop-blur-md shadow-lg border border-white/5' 
                : 'bg-transparent'
            }`}
        >
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className={`p-1 rounded-lg transition-colors ${scrolled ? '' : 'bg-white/10 backdrop-blur-sm'}`}>
                <Logo className="h-8 w-8 md:h-10 md:w-10" />
            </div>
            {/* Increased text size to 3xl because Teko is condensed. Removed hidden class to show on mobile. */}
            <span className="font-heading text-3xl font-semibold tracking-wide text-white shadow-black drop-shadow-md pt-1">LINAMVE</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden group ${
                    isActive(item.path)
                      ? 'text-white bg-white/10 shadow-inner'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive(item.path) && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linamve-secondary shadow-[0_-2px_6px_rgba(200,84,36,0.5)]"></span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            <button className="text-gray-300 hover:text-white p-1 relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 h-2 w-2 bg-linamve-secondary rounded-full border border-linamve-primary animate-pulse"></span>
            </button>
            <div className="hidden md:flex items-center gap-3 pl-4 border-l border-white/10">
               <div className="text-right">
                   <span className="block text-xs text-white font-bold leading-none">{CURRENT_USER.firstName}</span>
                   <span className="text-[10px] text-linamve-secondary uppercase font-bold tracking-wider">Cinturón Negro</span>
               </div>
               <img src={CURRENT_USER.avatarUrl} alt="User" className="h-9 w-9 rounded-xl border-2 border-white/10 object-cover" />
            </div>
            <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 md:ml-2 transition-colors">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;