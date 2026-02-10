
import React from 'react';
import { WorkoutPlan } from '../types';

interface SavedWorkoutsProps {
  plans: WorkoutPlan[];
  onSelect: (plan: WorkoutPlan) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

const SavedWorkouts: React.FC<SavedWorkoutsProps> = ({ plans, onSelect, onDelete, onBack }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500 pb-20 px-1">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">MEU <span className="text-emerald-500">HISTÓRICO</span></h2>
        <button 
          onClick={onBack}
          className="text-slate-500 hover:text-white flex items-center gap-1 font-black text-[10px] uppercase tracking-widest"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Sair
        </button>
      </div>

      {plans.length === 0 ? (
        <div className="bg-[#050505] border border-white/5 rounded-[2.5rem] p-16 text-center space-y-6">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-slate-700">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          </div>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em]">Sem treinos salvos</p>
          <button 
            onClick={onBack}
            className="bg-emerald-500 text-black px-6 py-4 rounded-2xl font-black text-xs uppercase italic tracking-tighter"
          >
            CRIAR AGORA
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              onClick={() => onSelect(plan)}
              className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 hover:border-emerald-500/30 transition-all active:scale-[0.98] group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.2em] italic">
                  {plan.createdAt ? new Date(plan.createdAt).toLocaleDateString('pt-BR') : 'Hoje'}
                </span>
                <button 
                  onClick={(e) => { e.stopPropagation(); if(plan.id) onDelete(plan.id); }}
                  className="text-slate-700 hover:text-red-500 p-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
              
              <h3 className="text-xl font-black text-white italic uppercase tracking-tighter group-hover:text-emerald-500 transition-colors leading-none mb-2">{plan.routineName}</h3>
              <p className="text-slate-600 text-[10px] font-bold uppercase tracking-tight line-clamp-1 italic">
                {plan.summary}
              </p>
              
              <div className="mt-6 flex items-center justify-between">
                <div className="flex -space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-5 h-5 rounded-full bg-white/5 border border-black"></div>
                  ))}
                </div>
                <span className="text-emerald-500 font-black text-[10px] italic uppercase tracking-widest flex items-center gap-1">
                  ABRIR FICHA
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedWorkouts;