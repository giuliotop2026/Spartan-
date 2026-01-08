import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import TrainingView from './components/TrainingView';
import StudyView from './components/StudyView';
import NutritionView from './components/NutritionView';
import MasterChat from './components/MasterChat';
import Onboarding from './components/Onboarding';
import { AppView, DailyPlan } from './types';
import { User, Activity, FileText, HeartPulse } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [dailyPlan, setDailyPlan] = useState<DailyPlan | null>(null);

  if (!dailyPlan) {
    return <Onboarding onPlanGenerated={setDailyPlan} />;
  }

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard plan={dailyPlan} onNavigate={setCurrentView} />;
      case AppView.TRAINING:
        return <TrainingView plan={dailyPlan} />;
      case AppView.STUDY:
        return <StudyView plan={dailyPlan} />;
      case AppView.NUTRITION:
        return <NutritionView plan={dailyPlan} />;
      case AppView.MASTER:
        return <MasterChat />;
      case AppView.PROFILE:
        return (
            <div className="space-y-6">
                 <header className="border-l-4 border-gold-600 pl-4">
                    <h2 className="text-3xl font-serif text-slate-200">Dossier Oplita</h2>
                </header>
                <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-red-900/20 rounded-full flex items-center justify-center text-red-600 border border-red-900/50">
                            <User size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white uppercase tracking-wider">Recluta</h3>
                            <p className="text-red-500 text-sm uppercase font-bold tracking-widest">Agoge Fase I</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                        <div className="p-4 bg-slate-950 rounded border border-slate-800">
                            <div className="flex items-center gap-2 text-slate-500 mb-1 text-xs uppercase"><Activity size={14}/> Peso</div>
                            <div className="text-xl text-white font-mono">88 kg</div>
                        </div>
                         <div className="p-4 bg-slate-950 rounded border border-slate-800">
                            <div className="flex items-center gap-2 text-slate-500 mb-1 text-xs uppercase"><FileText size={14}/> Obiettivo Studio</div>
                            <div className="text-xl text-white font-mono">-6 Esami</div>
                        </div>
                        <div className="p-4 bg-slate-950 rounded border border-slate-800 col-span-2">
                             <div className="flex items-center gap-2 text-slate-500 mb-1 text-xs uppercase"><HeartPulse size={14}/> Stato Medico</div>
                             <div className="text-white">Sangue: 7 | Dermatite Seborroica</div>
                        </div>
                    </div>
                </div>
            </div>
        );
      default:
        return <Dashboard plan={dailyPlan} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-red-900 selection:text-white">
      <Navigation currentView={currentView} setView={setCurrentView} />
      
      <main className="md:ml-64 min-h-screen p-6 md:p-12 max-w-5xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;