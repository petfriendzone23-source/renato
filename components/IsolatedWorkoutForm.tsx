
import React, { useState } from 'react';
import { ExperienceLevel } from '../types';

interface IsolatedWorkoutFormProps {
  onSubmit: (muscleGroup: string, level: ExperienceLevel) => void;
}

const IsolatedWorkoutForm: React.FC<IsolatedWorkoutFormProps> = ({ onSubmit }) => {
  const [muscleGroup, setMuscleGroup] = useState('Peito');
  const [level, setLevel] = useState<ExperienceLevel>(ExperienceLevel.BEGINNER);

  const muscleGroups = ['Peito', 'Costas', 'Pernas', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen', 'Glúteos', 'Panturrilhas'];
  const levels = Object.values(ExperienceLevel);

  return (
    <div className="bg-[#050505] border border-white/5 p-6 rounded-[2.5rem] shadow-2xl space-y-10 animate-in fade-in duration-500">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">TREINO <span className="text-emerald-500">ISOLADO</span></h2>
        <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">Escolha o foco de hoje</p>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Grupo Muscular</label>
          <div className="grid grid-cols-2 gap-2">
            {muscleGroups.map(group => (
              <button
                key={group}
                type="button"
                onClick={() => setMuscleGroup(group)}
                className={`p-4 rounded-2xl border text-[10px] font-black transition-all uppercase italic tracking-tighter ${
                  muscleGroup === group
                    ? 'bg-emerald-500 border-emerald-500 text-black'
                    : 'bg-[#0a0a0a] border-white/5 text-slate-500 hover:border-white/20'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nível</label>
          <div className="space-y-2">
            {levels.map(l => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={`w-full p-4 rounded-2xl border text-left text-[10px] font-black transition-all uppercase italic flex items-center justify-between ${
                  level === l
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500'
                    : 'bg-[#0a0a0a] border-white/5 text-slate-500 hover:border-white/20'
                }`}
              >
                <span>{l}</span>
                {level === l && <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => onSubmit(muscleGroup, level)}
        className="w-full bg-emerald-500 text-black font-black py-6 rounded-2xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.2)] flex items-center justify-center gap-3 text-lg uppercase italic active:scale-95"
      >
        <span>DETONAR AGORA</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  );
};

export default IsolatedWorkoutForm;