
import React, { useState } from 'react';
import { WorkoutPlan, Exercise } from '../types';

interface WorkoutResultProps {
  plan: WorkoutPlan;
  onBack: () => void;
  onSave: () => void;
  isSaved: boolean;
}

const WorkoutResult: React.FC<WorkoutResultProps> = ({ plan, onBack, onSave, isSaved }) => {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom duration-500 pb-20 px-1">
      {/* Modal de Demonstração */}
      {selectedExercise && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
              <h3 className="text-lg font-black text-white italic uppercase tracking-tighter">{selectedExercise.name}</h3>
              <button onClick={() => setSelectedExercise(null)} className="p-2 text-slate-500 hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="aspect-video bg-black rounded-3xl flex flex-col items-center justify-center border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-emerald-500/5"></div>
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="m9 8 6 4-6 4Z"/></svg>
                <p className="text-emerald-500/50 text-[10px] font-black uppercase tracking-widest">Demonstração Visual</p>
                
                <a 
                  href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(selectedExercise.name + ' exercise gym gif')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute bottom-4 bg-emerald-500 text-black px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all"
                >
                  VER NO GOOGLE
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                  <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Séries</div>
                  <div className="text-white font-black text-xl italic">{selectedExercise.sets}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                  <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Reps</div>
                  <div className="text-white font-black text-xl italic">{selectedExercise.reps}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                  <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Descanso</div>
                  <div className="text-emerald-500 font-black text-sm italic uppercase">{selectedExercise.rest}</div>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed font-medium bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="text-emerald-500 font-black block text-[10px] uppercase mb-1">Execução:</span>
                {selectedExercise.notes || "Foque na técnica e controle total do movimento."}
              </p>

              <button 
                onClick={() => setSelectedExercise(null)}
                className="w-full bg-white text-black py-4 rounded-2xl font-black uppercase italic tracking-tighter"
              >
                ENTENDIDO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header do Resultado */}
      <div className="flex flex-col gap-6 border-b border-white/5 pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500 text-black text-[9px] font-black rounded-full uppercase italic">
            <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping"></span>
            Plano Ativo
          </div>
          <h2 className="text-4xl font-black text-white leading-none uppercase italic tracking-tighter">{plan.routineName}</h2>
          <p className="text-slate-500 text-sm font-medium leading-tight">{plan.summary}</p>
        </div>
        
        <div className="flex gap-2">
          {!isSaved && (
            <button onClick={onSave} className="flex-1 bg-emerald-500 text-black px-4 py-3 rounded-2xl font-black text-xs uppercase italic tracking-tighter flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              Salvar
            </button>
          )}
          {isSaved && (
            <div className="flex-1 bg-white/10 border border-white/10 text-white px-4 py-3 rounded-2xl font-black text-xs uppercase italic flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              Salvo
            </div>
          )}
          <button onClick={onBack} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        </div>
      </div>

      {/* Lista de Treinos - Otimizada para Mobile (Cards) */}
      <div className="space-y-12">
        {plan.weeklySchedule.map((day, idx) => (
          <section key={idx} className="space-y-4">
            <div className="flex items-center gap-3">
               <span className="text-emerald-500 font-black text-4xl italic leading-none">{idx + 1}</span>
               <div>
                  <h3 className="text-xl font-black text-white uppercase italic leading-none">{day.dayName}</h3>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mt-1">{day.focus}</p>
               </div>
            </div>
            
            <div className="space-y-3">
              {day.exercises.map((ex, exIdx) => (
                <div 
                  key={exIdx} 
                  onClick={() => setSelectedExercise(ex)}
                  className="bg-[#0a0a0a] border border-white/5 p-5 rounded-3xl hover:border-emerald-500/30 transition-all active:scale-[0.98]"
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-black text-white italic leading-tight">{ex.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-tighter">Clique para ver execução</p>
                    </div>
                    <div className="bg-emerald-500 text-black px-2 py-1 rounded text-[10px] font-black uppercase italic">
                      {ex.sets} Sets
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Repetições</span>
                      <span className="text-white font-black text-base italic">{ex.reps}</span>
                    </div>
                    <div className="w-px h-8 bg-white/5"></div>
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Descanso</span>
                      <span className="text-emerald-500 font-black text-base italic">{ex.rest}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {plan.proTips && (
        <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-[2.5rem] space-y-4">
          <h4 className="text-sm font-black text-emerald-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
            Pro Tips
          </h4>
          <div className="space-y-3">
            {plan.proTips.map((tip, i) => (
              <p key={i} className="text-slate-400 text-xs font-medium leading-relaxed italic border-l-2 border-white/5 pl-4">
                {tip}
              </p>
            ))}
          </div>
        </div>
      )}

      <button onClick={() => window.print()} className="w-full py-6 text-slate-700 text-[10px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors">
        Imprimir Ficha (PDF)
      </button>
    </div>
  );
};

export default WorkoutResult;