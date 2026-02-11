
import React from 'react';
import { View } from '../types';
import { BRAND_NAME } from '../constants';

interface HeaderProps {
  setView: (view: View) => void;
  currentView: View;
}

const Header: React.FC<HeaderProps> = ({ setView, currentView }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setView(View.LANDING)}
        >
          <div className="w-10 h-10 bg-[#c19a6b] rounded-lg flex items-center justify-center text-black font-black text-xl group-hover:rotate-12 transition-transform">
            IA
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white uppercase">{BRAND_NAME}</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => setView(View.LANDING)}
            className={`text-sm font-medium hover:text-[#c19a6b] transition-colors ${currentView === View.LANDING ? 'text-[#c19a6b]' : 'text-gray-400'}`}
          >
            בית
          </button>
          <button 
            className="text-sm font-medium text-gray-400 hover:text-[#c19a6b] transition-colors"
            onClick={() => {
              const el = document.getElementById('workshops');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else setView(View.LANDING);
            }}
          >
            סדנאות קרובות
          </button>
          <button 
            onClick={() => setView(View.ADMIN)}
            className={`text-sm font-medium hover:text-[#c19a6b] transition-colors ${currentView === View.ADMIN ? 'text-[#c19a6b]' : 'text-gray-400'}`}
          >
            ניהול
          </button>
        </nav>

        <button 
          onClick={() => {
            const el = document.getElementById('workshops');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            else setView(View.LANDING);
          }}
          className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-semibold hover:bg-white/10 transition-all"
        >
          הזמן מקום
        </button>
      </div>
    </header>
  );
};

export default Header;
