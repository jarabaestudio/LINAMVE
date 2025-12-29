import React from 'react';
import TopNav from './TopNav';
import BottomNav from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-transparent flex flex-col text-linamve-text">
      <TopNav />
      
      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 relative z-10">
        {children}
      </main>

      {/* Mobile Nav */}
      <BottomNav />
    </div>
  );
};

export default Layout;