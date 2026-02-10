
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WorkoutForm from './components/WorkoutForm';
import WorkoutResult from './components/WorkoutResult';
import LoadingScreen from './components/LoadingScreen';
import SavedWorkouts from './components/SavedWorkouts';
import IsolatedWorkoutForm from './components/IsolatedWorkoutForm';
import Stopwatch from './components/Stopwatch';
import { WorkoutFormData, WorkoutPlan, ExperienceLevel } from './types';
import { generateWorkoutPlan, generateIsolatedWorkout } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<'form' | 'loading' | 'result' | 'saved' | 'isolated' | 'stopwatch'>('form');
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [savedPlans, setSavedPlans] = useState<WorkoutPlan[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('fitforge_saved_workouts');
    if (stored) {
      try {
        setSavedPlans(JSON.parse(stored));
      } catch (e) {
        console.error("Erro ao carregar treinos", e);
      }
    }
  }, []);

  const handleSubmit = async (data: WorkoutFormData) => {
    setView('loading');
    setError(null);
    try {
      const plan = await generateWorkoutPlan(data);
      const planWithMetadata = {
        ...plan,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString()
      };
      setWorkoutPlan(planWithMetadata);
      setView('result');
    } catch (err) {
      setError('Houve um erro ao gerar seu treino. Por favor, tente novamente.');
      setView('form');
    }
  };

  const handleIsolatedSubmit = async (muscleGroup: string, level: ExperienceLevel) => {
    setView('loading');
    setError(null);
    try {
      const plan = await generateIsolatedWorkout(muscleGroup, level);
      const planWithMetadata = {
        ...plan,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString()
      };
      setWorkoutPlan(planWithMetadata);
      setView('result');
    } catch (err) {
      setError('Houve um erro ao gerar seu treino isolado. Por favor, tente novamente.');
      setView('isolated');
    }
  };

  const savePlan = (plan: WorkoutPlan) => {
    const alreadySaved = savedPlans.find(p => p.id === plan.id);
    if (!alreadySaved) {
      const newSaved = [plan, ...savedPlans];
      setSavedPlans(newSaved);
      localStorage.setItem('fitforge_saved_workouts', JSON.stringify(newSaved));
    }
  };

  const deletePlan = (id: string) => {
    const filtered = savedPlans.filter(p => p.id !== id);
    setSavedPlans(filtered);
    localStorage.setItem('fitforge_saved_workouts', JSON.stringify(filtered));
  };

  const openSavedPlan = (plan: WorkoutPlan) => {
    setWorkoutPlan(plan);
    setView('result');
  };

  const handleReset = () => {
    setWorkoutPlan(null);
    setView('form');
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 selection:bg-emerald-500/30">
      <Header 
        onLogoClick={handleReset} 
        onSavedClick={() => setView('saved')} 
        onIsolatedClick={() => setView('isolated')}
        onStopwatchClick={() => setView('stopwatch')}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-6 md:py-12">
        {view === 'form' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center space-y-3 px-2">
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter italic text-white uppercase">
                TREINE <span className="text-emerald-500">COMO ELITE</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto font-medium">
                Sua ficha de academia gerada por IA. Foco total em resultados.
              </p>
            </div>
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl text-center text-sm font-bold">
                {error}
              </div>
            )}
            
            <WorkoutForm onSubmit={handleSubmit} />
          </div>
        )}

        {view === 'isolated' && (
          <div className="space-y-8 max-w-2xl mx-auto">
             {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl text-center">
                {error}
              </div>
            )}
            <IsolatedWorkoutForm onSubmit={handleIsolatedSubmit} />
            <button 
              onClick={handleReset}
              className="w-full text-slate-600 hover:text-emerald-500 font-black transition-colors py-4 text-xs uppercase tracking-widest"
            >
              ← Voltar para Treino Completo
            </button>
          </div>
        )}

        {view === 'loading' && <LoadingScreen />}

        {view === 'result' && workoutPlan && (
          <WorkoutResult 
            plan={workoutPlan} 
            onBack={handleReset} 
            onSave={() => savePlan(workoutPlan)}
            isSaved={savedPlans.some(p => p.id === workoutPlan.id)}
          />
        )}

        {view === 'saved' && (
          <SavedWorkouts 
            plans={savedPlans} 
            onSelect={openSavedPlan} 
            onDelete={deletePlan}
            onBack={handleReset}
          />
        )}

        {view === 'stopwatch' && (
          <Stopwatch onBack={handleReset} />
        )}
      </main>

      <footer className="py-8 text-center text-slate-700 text-[10px] font-bold uppercase tracking-[0.3em] border-t border-white/5 mt-auto">
        <p>FitForge AI • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default App;
