
import React, { useState, useEffect, useRef } from 'react';

interface StopwatchProps {
  onBack: () => void;
}

const Stopwatch: React.FC<StopwatchProps> = ({ onBack }) => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Sound generator using Web Audio API
  const playSound = (freq: number, type: OscillatorType = 'sine', duration = 0.1) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = window.setInterval(() => {
        setTime((time) => time + 10);
      }, 10);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, isPaused]);

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
    playSound(880, 'square', 0.05); // High beep
  };

  const handlePause = () => {
    setIsPaused(true);
    playSound(440, 'sine', 0.1); // Lower beep
  };

  const handleReset = () => {
    setIsActive(false);
    setTime(0);
    setLaps([]);
    playSound(220, 'sine', 0.2); // Reset sound
  };

  const handleLap = () => {
    setLaps([time, ...laps]);
    playSound(660, 'sine', 0.05); // Lap sound
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return {
      m: minutes.toString().padStart(2, '0'),
      s: seconds.toString().padStart(2, '0'),
      ms: milliseconds.toString().padStart(2, '0')
    };
  };

  const t = formatTime(time);

  return (
    <div className="flex flex-col items-center justify-center space-y-12 animate-in slide-in-from-bottom duration-500 py-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">PERFORMANCE <span className="text-emerald-500">TIMER</span></h2>
        <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">Cronometre seu descanso e suas séries</p>
      </div>

      {/* Main Display Container */}
      <div className="relative group">
        {/* Glow Background */}
        <div className={`absolute inset-0 bg-emerald-500/20 blur-[80px] rounded-full transition-opacity duration-500 ${isActive && !isPaused ? 'opacity-100 animate-pulse' : 'opacity-20'}`}></div>
        
        {/* Circle Progress Visualizer */}
        <div className="relative w-72 h-72 md:w-80 md:h-80 bg-black rounded-full border-4 border-white/5 flex items-center justify-center shadow-2xl overflow-hidden">
            {/* Pulsing ring */}
            {isActive && !isPaused && (
                <div className="absolute inset-0 border-4 border-emerald-500 rounded-full animate-ping opacity-20"></div>
            )}
            
            <div className="flex flex-col items-center z-10">
                <div className="flex items-baseline text-white">
                    <span className="text-6xl md:text-7xl font-black italic tracking-tighter tabular-nums">{t.m}</span>
                    <span className="text-emerald-500 text-4xl font-black mx-1">:</span>
                    <span className="text-6xl md:text-7xl font-black italic tracking-tighter tabular-nums">{t.s}</span>
                    <span className="text-emerald-500 text-2xl font-black ml-1 tabular-nums">.{t.ms}</span>
                </div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-4">Minutes / Seconds</div>
            </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {(!isActive || isPaused) ? (
          <button 
            onClick={handleStart}
            className="col-span-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black py-6 rounded-3xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3 text-xl uppercase italic tracking-tighter active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="m7 4 12 8-12 8V4z"/></svg>
            {time === 0 ? "INICIAR" : "RETOMAR"}
          </button>
        ) : (
          <button 
            onClick={handlePause}
            className="col-span-2 bg-white text-black font-black py-6 rounded-3xl transition-all flex items-center justify-center gap-3 text-xl uppercase italic tracking-tighter active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
            PAUSAR
          </button>
        )}

        <button 
          onClick={handleLap}
          disabled={!isActive}
          className="bg-slate-900 border border-white/5 text-white font-black py-4 rounded-2xl transition-all uppercase italic tracking-tighter disabled:opacity-20 active:scale-95"
        >
          LAP
        </button>

        <button 
          onClick={handleReset}
          className="bg-slate-900 border border-white/5 text-slate-500 hover:text-red-500 transition-colors font-black py-4 rounded-2xl uppercase italic tracking-tighter active:scale-95"
        >
          RESET
        </button>
      </div>

      {/* Lap List */}
      {laps.length > 0 && (
        <div className="w-full max-w-sm space-y-2 max-h-48 overflow-y-auto pr-2 scrollbar-thin">
          <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4 flex justify-between">
            <span>Voltas / Séries</span>
            <span>Tempo</span>
          </div>
          {laps.map((lap, index) => {
            const formatted = formatTime(lap);
            return (
              <div key={index} className="flex justify-between items-center bg-[#0a0a0a] border border-white/5 p-4 rounded-xl animate-in fade-in slide-in-from-left duration-200">
                <span className="text-emerald-500 font-black italic">#{laps.length - index}</span>
                <span className="text-white font-black italic tabular-nums">{formatted.m}:{formatted.s}.{formatted.ms}</span>
              </div>
            );
          })}
        </div>
      )}

      <button 
        onClick={onBack}
        className="w-full text-slate-700 hover:text-emerald-500 font-black transition-colors py-4 text-[10px] uppercase tracking-[0.4em]"
      >
        ← Voltar ao Início
      </button>
    </div>
  );
};

export default Stopwatch;
