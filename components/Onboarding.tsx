import React, { useState } from 'react';
import { UserProfile } from '../types';
import { generateInitialPlan } from '../services/geminiService';
import { Loader2, ArrowRight, Shield } from 'lucide-react';

interface OnboardingProps {
  onPlanGenerated: (plan: any) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onPlanGenerated }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const user: UserProfile = {
    age: 24,
    height: 183,
    weight: 88,
    bloodStatus: "7",
    conditions: ["Dermatite Seborroica"],
    goal: "Migliore versione in 3 mesi",
    education: "Informatica, mancano 6 esami"
  };

  const startJourney = async () => {
    setLoading(true);
    setError('');
    try {
      const plan = await generateInitialPlan(user);
      onPlanGenerated(plan);
    } catch (e) {
      console.error(e);
      setError('Il Comandante non ha approvato il piano. Riprova il collegamento.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-red-900 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-slate-800 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-md space-y-10 relative z-10">
        <div className="space-y-4 flex flex-col items-center">
            <Shield size={64} className="text-red-700 mb-4" />
            <h1 className="text-5xl md:text-6xl font-serif text-slate-100 tracking-widest">AGOGE</h1>
            <p className="text-red-500 text-sm uppercase tracking-[0.3em] font-bold">Protocollo Spartan Zenith</p>
        </div>

        <div className="bg-slate-900/80 backdrop-blur border border-slate-800 p-8 rounded-sm text-left space-y-6 shadow-2xl">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">Dati Recluta</h3>
            <div className="grid grid-cols-2 gap-4 text-slate-300 text-sm font-mono">
                <div>
                    <span className="block text-slate-600 text-xs uppercase">Altezza</span>
                    {user.height} cm
                </div>
                <div>
                    <span className="block text-slate-600 text-xs uppercase">Peso</span>
                    {user.weight} kg
                </div>
                <div className="col-span-2">
                    <span className="block text-slate-600 text-xs uppercase">Condizione</span>
                    <span className="text-red-400">Dermatite Seborroica (MTC: Heat)</span>
                </div>
                <div className="col-span-2">
                     <span className="block text-slate-600 text-xs uppercase">Obiettivo</span>
                     Basi di Dati & Calisthenics
                </div>
            </div>
        </div>

        {error && (
            <div className="p-4 bg-red-900/20 border border-red-900/50 text-red-400 text-sm rounded">
                {error}
            </div>
        )}

        <button 
            onClick={startJourney}
            disabled={loading}
            className="w-full py-5 bg-red-700 hover:bg-red-600 text-white font-bold text-lg uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(185,28,28,0.3)] disabled:opacity-50 disabled:cursor-not-allowed clip-path-polygon"
            style={{clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)"}}
        >
            {loading ? <Loader2 className="animate-spin" /> : <>Inizia Addestramento <ArrowRight /></>}
        </button>
        
        <p className="text-xs text-slate-600 uppercase tracking-widest">
            "Molon Labe"
        </p>
      </div>
    </div>
  );
};

export default Onboarding;