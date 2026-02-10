
import React from 'react';

interface HeaderProps {
  onLogoClick: () => void;
  onSavedClick: () => void;
  onIsolatedClick: () => void;
  onStopwatchClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick, onSavedClick, onIsolatedClick, onStopwatchClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button 
          onClick={onLogoClick}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 bg-emerald-500 rounded flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-emerald-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/></svg>
          </div>
          <span className="text-lg font-black tracking-tighter text-white uppercase italic">FIT<span className="text-emerald-500">FORGE</span></span>
        </button>
        
        <nav className="flex items-center gap-1 md:gap-2">
          <button 
            onClick={onStopwatchClick}
            className="flex items-center gap-2 text-[10px] font-black text-white hover:bg-white/10 transition-colors px-3 py-2 rounded-lg border border-white/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span className="hidden sm:inline italic">CRONÔMETRO</span>
          </button>

          <button 
            onClick={onIsolatedClick}
            className="flex items-center gap-2 text-[10px] font-black text-emerald-500 hover:bg-emerald-500/10 transition-colors px-3 py-2 rounded-lg border border-emerald-500/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m2 12 10-10 10 10"/></svg>
            <span className="hidden sm:inline">ISOLADO</span>
          </button>

          <button 
            onClick={onSavedClick}
            className="p-2 text-slate-400 hover:text-emerald-500 transition-colors"
            title="Meus Treinos"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
