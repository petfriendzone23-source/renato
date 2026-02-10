
import React, { useState, useEffect } from 'react';

const messages = [
  "ESMAGANDO AS FIBRAS...",
  "OTIMIZANDO VOLUME...",
  "DESENHANDO A SÉRIE...",
  "PREPARANDO O SHAPE...",
  "QUASE LÁ, ATLETA!"
];

const LoadingScreen: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-24 space-y-10 animate-in fade-in duration-300">
      <div className="relative">
        <div className="w-20 h-20 border-[6px] border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/></svg>
        </div>
      </div>
      
      <div className="text-center space-y-3">
        <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Construindo...</h3>
        <p className="text-emerald-500 text-xs font-black uppercase tracking-[0.3em] animate-pulse">
          {messages[msgIndex]}
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;