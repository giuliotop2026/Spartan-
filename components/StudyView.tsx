import React, { useState, useEffect } from 'react';
import { DailyPlan } from '../types';
import { BrainCircuit, Lightbulb, Pause, Play, Scroll } from 'lucide-react';

interface StudyViewProps {
  plan: DailyPlan;
}

const StudyView: React.FC<StudyViewProps> = ({ plan }) => {
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 min pomodoro

  useEffect(() => {
    let interval: number | undefined;
    if (timerActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const toggleTimer = () => setTimerActive(!timerActive);
  const resetTimer = () => {
    setTimerActive(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="mb-8 border-l-4 border-blue-600 pl-4">
        <h2 className="text-3xl font-serif text-blue-500 mb-2">Biblioteca Strategica</h2>
        <p className="text-slate-400">La mente è l'arma più affilata. Basi di Dati non si studia, si conquista.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategy Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6">
            <div className="flex items-center gap-3 mb-4 text-blue-500">
                <Scroll size={24} />
                <h3 className="font-serif text-xl text-slate-200">Piano di Battaglia</h3>
            </div>
            <div className="mb-6">
                <span className="text-xs font-bold bg-blue-900/20 text-blue-400 px-2 py-1 rounded border border-blue-900/50 uppercase tracking-wider">
                    {plan.studyTask.method}
                </span>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mb-4">
                {plan.studyTask.description}
            </p>
            <div className="bg-slate-950 p-4 border-l-2 border-gold-500">
                <h4 className="text-xs font-bold text-gold-500 uppercase mb-2">Ordine Esecutivo</h4>
                <p className="text-slate-200 italic">{plan.studyTask.actionItem}</p>
            </div>
        </div>

        {/* Timer Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            <h3 className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-6">Timer Focus Assoluto</h3>
            
            <div className="text-7xl font-mono text-slate-100 font-bold mb-8 tracking-tighter">
                {formatTime(timeLeft)}
            </div>

            <div className="flex gap-4">
                <button 
                    onClick={toggleTimer}
                    className="flex items-center gap-2 px-8 py-3 bg-blue-700 hover:bg-blue-600 text-white font-bold transition-all uppercase tracking-widest text-sm"
                >
                    {timerActive ? <><Pause size={16}/> Pausa</> : <><Play size={16}/> Focus</>}
                </button>
                <button 
                    onClick={resetTimer}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all uppercase tracking-widest text-sm"
                >
                    Reset
                </button>
            </div>
        </div>
      </div>

      {/* Database Specific Tip */}
      <div className="bg-slate-900 border border-slate-800 p-6 relative">
        <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-800 rounded text-gold-500">
                <BrainCircuit size={24} />
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-200 mb-2 uppercase tracking-wide">Consiglio Tattico: Basi di Dati</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                    Per gli esami di database, smetti di leggere la teoria sulle forme normali. 
                    Prendi uno scenario reale (es. "Netflix") e prova a disegnare il diagramma E-R da zero su carta. 
                    Poi prova a normalizzarlo fino alla BCNF. L'apprendimento avviene quando il cervello deve risolvere un problema, non quando osserva una soluzione.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StudyView;