import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';

const Register: React.FC = () => {
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white px-6 py-8 flex flex-col">
      <Link to="/login" className="self-start text-gray-800 p-2 hover:bg-gray-100 rounded-full mb-4">
        <ArrowLeft size={24} />
      </Link>

      <div className="flex-1 flex flex-col items-center justify-center max-w-sm mx-auto w-full">
         
         <div className="text-center mb-8">
            <Logo className="h-16 w-16 mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-linamve-primary font-heading">Athlete Registration</h1>
         </div>

         <form onSubmit={handleRegister} className="w-full space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                    type="text" 
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-linamve-secondary/20 bg-gray-50 focus:bg-white"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-linamve-secondary/20 bg-gray-50 focus:bg-white"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input 
                    type="password" 
                    placeholder="Password"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-linamve-secondary/20 bg-gray-50 focus:bg-white"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input 
                    type="password" 
                    placeholder="Confirm Password"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-linamve-secondary/20 bg-gray-50 focus:bg-white"
                />
            </div>

            <button 
                type="submit"
                className="w-full bg-linamve-secondary text-white font-bold py-4 rounded-xl shadow-md hover:bg-red-700 transition-colors mt-6"
            >
                Register
            </button>
         </form>

         <p className="text-center text-gray-600 text-sm mt-6">
            Already have an account? <Link to="/login" className="text-linamve-primary font-bold hover:underline">Log in.</Link>
         </p>
      </div>
    </div>
  );
};

export default Register;