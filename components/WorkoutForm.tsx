
import React, { useState } from 'react';
import { WorkoutFormData, FitnessGoal, ExperienceLevel } from '../types';

interface WorkoutFormProps {
  onSubmit: (data: WorkoutFormData) => void;
}

const WorkoutForm: React.FC<WorkoutFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<WorkoutFormData>({
    goal: FitnessGoal.HYPERTROPHY,
    level: ExperienceLevel.BEGINNER,
    daysPerWeek: 3,
    availableEquipment: ['Halteres', 'Máquinas'],
    focusAreas: ['Corpo Inteiro'],
    notes: ''
  });

  const goals = Object.values(FitnessGoal);
  const levels = Object.values(ExperienceLevel);
  const equipments = ['Halteres', 'Barra', 'Máquinas', 'Peso do Corpo', 'Elásticos', 'Kettlebell'];
  const focusOptions = ['Peito', 'Costas', 'Pernas', 'Ombros', 'Braços', 'Abdômen', 'Corpo Inteiro'];

  const handleEquipmentToggle = (item: string) => {
    setFormData(prev => ({
      ...prev,
      availableEquipment: prev.availableEquipment.includes(item)
        ? prev.availableEquipment.filter(i => i !== item)
        : [...prev.availableEquipment, item]
    }));
  };

  const handleFocusToggle = (item: string) => {
    setFormData(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(item)
        ? prev.focusAreas.filter(i => i !== item)
        : [...prev.focusAreas, item]
    }));
  };

  return (
    <form 
      onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }}
      className="bg-[#050505] border border-white/5 p-5 md:p-8 rounded-[2rem] shadow-2xl space-y-10"
    >
      <div className="space-y-8">
        {/* Goal Selection */}
        <div className="space-y-4">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Objetivo Principal</label>
          <div className="grid grid-cols-1 gap-2">
            {goals.map(g => (
              <button
                key={g}
                type="button"
                onClick={() => setFormData({ ...formData, goal: g })}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  formData.goal === g 
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                    : 'bg-[#0a0a0a] border-white/5 text-slate-500'
                }`}
              >
                <span className="font-bold">{g}</span>
                {formData.goal === g && <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>}
              </button>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="space-y-4">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Sua Experiência</label>
          <div className="space-y-2">
            {levels.map(l => (
              <button
                key={l}
                type="button"
                onClick={() => setFormData({ ...formData, level: l })}
                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                  formData.level === l 
                    ? 'bg-emerald-500 text-black border-emerald-500' 
                    : 'bg-[#0a0a0a] border-white/5 text-slate-500'
                }`}
              >
                <span className="text-xs md:text-sm font-black italic uppercase">{l}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Days Per Week Slider */}
        <div className="space-y-6 pt-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Frequência Semanal</label>
            <span className="text-emerald-500 font-black text-xl italic">{formData.daysPerWeek}x</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="7" 
            step="1"
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            value={formData.daysPerWeek}
            onChange={(e) => setFormData({ ...formData, daysPerWeek: parseInt(e.target.value) })}
          />
        </div>

        {/* Equipment Checkboxes */}
        <div className="space-y-4">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Equipamentos</label>
          <div className="flex flex-wrap gap-2">
            {equipments.map(eq => (
              <button
                key={eq}
                type="button"
                onClick={() => handleEquipmentToggle(eq)}
                className={`px-4 py-3 rounded-xl border text-[10px] font-black transition-all uppercase tracking-tighter ${
                  formData.availableEquipment.includes(eq)
                    ? 'bg-emerald-500 text-black border-emerald-500'
                    : 'bg-[#0a0a0a] border-white/5 text-slate-500'
                }`}
              >
                {eq}
              </button>
            ))}
          </div>
        </div>

        {/* Focus Area Checkboxes */}
        <div className="space-y-4">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Pontos de Foco</label>
          <div className="flex flex-wrap gap-2">
            {focusOptions.map(fo => (
              <button
                key={fo}
                type="button"
                onClick={() => handleFocusToggle(fo)}
                className={`px-4 py-3 rounded-xl border text-[10px] font-black transition-all uppercase tracking-tighter ${
                  formData.focusAreas.includes(fo)
                    ? 'bg-white text-black border-white'
                    : 'bg-[#0a0a0a] border-white/5 text-slate-500'
                }`}
              >
                {fo}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Observações (Opcional)</label>
          <textarea 
            placeholder="Ex: Lesão no joelho, foco em panturrilha..."
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-4 py-4 text-slate-100 focus:border-emerald-500 outline-none transition-all h-32 resize-none text-sm font-medium"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>
      </div>

      <button 
        type="submit"
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-6 px-6 rounded-2xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.2)] flex items-center justify-center gap-3 group text-xl uppercase italic tracking-tighter active:scale-95"
      >
        <span>CONSTRUIR TREINO</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </form>
  );
};

export default WorkoutForm;