import React from 'react';
import { DailyPlan } from '../types';
import { ArrowRight, Flame, Brain, Info, Utensils } from 'lucide-react';

interface DashboardProps {
  plan: DailyPlan | null;
  onNavigate: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ plan, onNavigate }) => {
  if (!plan) return <div className="p-8 text-center text-slate-500 animate-pulse">L'Oracolo sta consultando gli dei...</div>;

  return (
    <div className="space-y-8 pb-20 md:pb-0">
      <header className="space-y-2 border-l-4 border-red-600 pl-4">
        <h2 className="text-3xl font-serif text-slate-100">Giorno {plan.day}</h2>
        <p className="text-red-500 uppercase tracking-widest text-sm font-bold">{plan.focus}</p>
      </header>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Workout Card */}
        <div 
          onClick={() => onNavigate('TRAINING')}
          className="bg-slate-900/50 border border-slate-800 p-6 rounded-sm hover:border-red-600/50 transition-colors cursor-pointer group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-red-600/5 rounded-bl-full pointer-events-none"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-800 rounded text-red-500 group-hover:bg-red-600 group-hover:text-slate-950 transition-colors">
              <Flame size={24} />
            </div>
            <ArrowRight size={20} className="text-slate-600 group-hover:text-red-500" />
          </div>
          <h3 className="text-xl font-serif text-slate-200 mb-1">Arena (Forza)</h3>
          <p className="text-slate-400 text-sm mb-4">Protocollo: Alcatraz</p>
          <div className="space-y-2">
            {plan.workout.slice(0, 2).map((ex, idx) => (
              <div key={idx} className="flex items-center text-sm text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-red-600 mr-2"></div>
                {ex.name}
              </div>
            ))}
          </div>
        </div>

        {/* Nutrition Card */}
        <div 
          onClick={() => onNavigate('NUTRITION')}
          className="bg-slate-900/50 border border-slate-800 p-6 rounded-sm hover:border-green-600/50 transition-colors cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-800 rounded text-green-500 group-hover:bg-green-600 group-hover:text-slate-950 transition-colors">
              <Utensils size={24} />
            </div>
            <ArrowRight size={20} className="text-slate-600 group-hover:text-green-500" />
          </div>
          <h3 className="text-xl font-serif text-slate-200 mb-1">Mensa (Carburante)</h3>
          <p className="text-slate-400 text-sm mb-4">MTC: {plan.nutrition?.mtcTip.slice(0, 25)}...</p>
          <div className="space-y-2 text-sm text-slate-300">
            <div className="flex justify-between">
                <span>Kcal Totali</span>
                <span className="font-mono text-green-400">{plan.nutrition?.totalCalories}</span>
            </div>
             <div className="flex justify-between">
                <span>Pasti</span>
                <span className="font-mono text-white">{plan.nutrition?.meals.length}</span>
            </div>
          </div>
        </div>

        {/* Study Card */}
        <div 
          onClick={() => onNavigate('STUDY')}
          className="bg-slate-900/50 border border-slate-800 p-6 rounded-sm hover:border-blue-500/50 transition-colors cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-800 rounded text-blue-400 group-hover:bg-blue-500 group-hover:text-slate-950 transition-colors">
              <Brain size={24} />
            </div>
            <ArrowRight size={20} className="text-slate-600 group-hover:text-blue-400" />
          </div>
          <h3 className="text-xl font-serif text-slate-200 mb-1">Strategia (Studio)</h3>
          <p className="text-slate-400 text-sm mb-4">Metodo: {plan.studyTask.method}</p>
          <p className="text-slate-300 text-sm line-clamp-2 italic">"{plan.studyTask.actionItem}"</p>
        </div>

        {/* MTC/Health Card */}
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-sm md:col-span-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-800 rounded text-gold-500">
              <Info size={24} />
            </div>
            <h3 className="text-xl font-serif text-slate-200">Disciplina Spartana</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-950/50 p-4 border-l-2 border-gold-500">
                 <h4 className="text-xs uppercase text-slate-500 font-bold mb-1">MTC & Pelle</h4>
                 <p className="text-slate-300 text-sm">{plan.lifestyleTip}</p>
            </div>
            <div className="bg-slate-950/50 p-4 border-l-2 border-red-500">
                 <h4 className="text-xs uppercase text-slate-500 font-bold mb-1">Ordine del Giorno</h4>
                 <p className="text-slate-300 text-sm">Non c'è spazio per la debolezza. Esegui il piano. La perfezione è l'unico standard accettabile nell'Agoge.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;