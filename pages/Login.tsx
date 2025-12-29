import React from 'react';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-linamve-base text-white">
      
      {/* LEFT SIDE - IMAGE & BRANDING */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-black">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1544367563-12123d815d19?q=80&w=2000&auto=format&fit=crop" 
          alt="Martial Arts Action" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-linamve-primary/90 via-linamve-primary/70 to-linamve-secondary/40"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-linamve-secondary rounded-full blur-[120px] opacity-30 animate-float"></div>

        {/* Content Layer */}
        <div className="relative z-10 p-12 flex flex-col justify-between h-full w-full">
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20">
                        <Logo className="h-6 w-6" />
                    </div>
                    {/* Increased size for Teko */}
                    <span className="font-heading text-3xl font-bold tracking-widest uppercase pt-1">LINAMVE</span>
                </div>
                {/* Increased sizes for Teko */}
                <h1 className="text-6xl lg:text-7xl font-heading font-bold leading-[0.9] mb-6 tracking-tight uppercase">
                    Domina tu camino <br/> 
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-linamve-secondary">hacia la victoria.</span>
                </h1>
                <p className="text-lg text-gray-300 max-w-md font-light leading-relaxed">
                    La plataforma definitiva para gestionar tu carrera marcial. Inscripciones, rankings y estadísticas en tiempo real.
                </p>
            </div>

            <div className="glass p-6 rounded-2xl">
                <div className="flex items-center gap-4">
                    <img src="https://picsum.photos/id/1005/100/100" alt="Athlete" className="w-12 h-12 rounded-full border-2 border-linamve-secondary" />
                    <div>
                        <p className="text-sm font-medium italic text-gray-200">"LINAMVE transformó la forma en que nuestro dojo gestiona los torneos. Es indispensable."</p>
                        <p className="text-[10px] text-linamve-secondary font-bold mt-2 uppercase tracking-widest">Sensei Miguel Diaz</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* RIGHT SIDE - FORM */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 py-12 relative overflow-hidden bg-[#0F0E17]">
        
        {/* Mobile-only background effects */}
        <div className="lg:hidden absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-linamve-primary rounded-full blur-[100px] opacity-40"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="text-center lg:text-left mb-10">
             <div className="lg:hidden flex justify-center mb-6">
                 <div className="w-16 h-16 bg-gradient-to-br from-linamve-secondary to-red-700 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 border border-white/20">
                     <Logo className="h-10 w-10" />
                 </div>
             </div>
             {/* Increased size for Teko */}
             <h2 className="text-5xl font-heading font-bold text-white mb-2 uppercase tracking-tight">Bienvenido</h2>
             <p className="text-gray-400 text-sm font-medium">Ingresa tus credenciales para acceder al Tatami.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Correo Electrónico</label>
               <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={20} className="text-gray-500 group-focus-within:text-linamve-secondary transition-colors" />
                  </div>
                  <input 
                      type="email" 
                      placeholder="nombre@ejemplo.com"
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-linamve-secondary focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-linamve-secondary text-gray-200 placeholder-gray-600 transition-all font-medium"
                      required 
                  />
               </div>
            </div>

            <div className="space-y-2">
               <div className="flex justify-between ml-1">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Contraseña</label>
                   <a href="#" className="text-xs text-linamve-secondary hover:text-white transition-colors font-bold uppercase tracking-wide">¿Recuperar?</a>
               </div>
               <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={20} className="text-gray-500 group-focus-within:text-linamve-secondary transition-colors" />
                  </div>
                  <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-linamve-secondary focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-linamve-secondary text-gray-200 placeholder-gray-600 transition-all font-medium"
                      required 
                  />
               </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-linamve-secondary hover:bg-orange-600 text-white font-heading font-bold text-xl uppercase tracking-wider py-4 rounded-xl shadow-glow transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group mt-8"
            >
              <span>Entrar al Tatami</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
             <p className="text-gray-500 text-sm">
                ¿Aún no eres miembro? <Link to="/register" className="text-white font-bold hover:text-linamve-secondary transition-colors ml-1 uppercase text-xs tracking-wide">Inscríbete gratis</Link>
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;