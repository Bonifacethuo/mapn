
import React from 'react';
import { Heart } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
  onHomeClick: () => void;
  onContactClick: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick, onHomeClick, onContactClick, isLoggedIn, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between bg-white/70 backdrop-blur-lg border border-white/40 rounded-full px-6 py-2 shadow-lg">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={onHomeClick}
        >
          <div className="p-1.5 bg-rose-500 rounded-full group-hover:rotate-12 transition-transform">
            <Heart className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-romantic text-2xl text-rose-600 font-bold">Love Link</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-rose-700">
          <button onClick={onHomeClick} className="hover:text-rose-400 transition-colors">Home</button>
          <button onClick={onContactClick} className="hover:text-rose-400 transition-colors">Contact</button>
        </div>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <button 
              onClick={onLogout}
              className="px-5 py-2 text-sm font-bold text-rose-500 border-2 border-rose-100 rounded-full hover:bg-rose-50 transition-all"
            >
              Sign Out
            </button>
          ) : (
            <button 
              onClick={onLoginClick}
              className="px-6 py-2 text-sm font-bold text-white bg-rose-500 rounded-full shadow-md shadow-rose-200 hover:bg-rose-600 hover:scale-105 transition-all"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
