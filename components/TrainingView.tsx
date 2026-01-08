import React, { useState } from 'react';
import { DailyPlan, TrainingExercise } from '../types';
import { Play, CheckCircle, ExternalLink, Search, Sword } from 'lucide-react';
import { searchVideoResources } from '../services/geminiService';

interface TrainingViewProps {
  plan: DailyPlan;
}

const TrainingView: React.FC<TrainingViewProps> = ({ plan }) => {
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [resources, setResources] = useState<{[key: number]: Array<{title: string, uri: string}>}>({});
  const [loadingRes, setLoadingRes] = useState<number | null>(null);

  const toggleComplete = (idx: number) => {
    const newSet = new Set(completed);
    if (newSet.has(idx)) newSet.delete(idx);
    else newSet.add(idx);
    setCompleted(newSet);
  };

  const handleFindVideo = async (idx: number, query: string) => {
    if (resources[idx]) return; // Already loaded
    setLoadingRes(idx);
    const results = await searchVideoResources(query + " calisthenics tutorial perfect form");
    setResources(prev => ({...prev, [idx]: results}));
    setLoadingRes(null);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="mb-8 border-l-4 border-red-600 pl-4">
        <h2 className="text-3xl font-serif text-slate-100 mb-2">Arena di Combattimento</h2>
        <p className="text-slate-400">Il metodo Alcatraz non ammette errori. La forma è tutto. Il dolore è debolezza che lascia il corpo.</p>
      </header>

      <div className="space-y-4">
        {plan.workout.map((exercise, idx) => (
          <div 
            key={idx} 
            className={`bg-slate-900 border ${completed.has(idx) ? 'border-red-900 bg-red-900/10' : 'border-slate-800'} rounded-sm p-6 transition-all`}
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-0.5 bg-red-900/30 text-red-500 text-[10px] font-bold uppercase tracking-widest border border-red-900/50">
                    {exercise.progressionLevel}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-slate-200">{exercise.name}</h3>
                </div>
                
                <div className="flex gap-4 text-sm text-slate-400 mb-4 font-mono">
                  <span>SERIE: <span className="text-white">{exercise.sets}</span></span>
                  <span>RIPETIZIONI: <span className="text-white">{exercise.reps}</span></span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {exercise.description}
                </p>

                {/* Resource Section */}
                {resources[idx] ? (
                  <div className="mt-4 bg-slate-950 p-3 border border-slate-800">
                    <p className="text-xs text-slate-500 uppercase mb-2 font-bold flex items-center gap-2"><Sword size={12}/> Tecnica di Guerra</p>
                    <div className="space-y-2">
                        {resources[idx].map((res, rIdx) => (
                            <a 
                                key={rIdx} 
                                href={res.uri} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors truncate"
                            >
                                <ExternalLink size={14} />
                                <span className="truncate">{res.title}</span>
                            </a>
                        ))}
                    </div>
                  </div>
                ) : (
                    <button 
                        onClick={() => handleFindVideo(idx, exercise.videoQuery || exercise.name)}
                        disabled={loadingRes === idx}
                        className="flex items-center gap-2 text-xs text-slate-400 hover:text-white font-semibold uppercase tracking-widest transition-colors border border-slate-700 px-3 py-2 hover:bg-slate-800"
                    >
                        {loadingRes === idx ? (
                            <span className="animate-pulse">Consultando i maestri...</span>
                        ) : (
                            <>
                                <Play size={14} /> Visiona Esecuzione
                            </>
                        )}
                    </button>
                )}
              </div>

              <button 
                onClick={() => toggleComplete(idx)}
                className={`flex-shrink-0 p-3 rounded-full transition-colors ${
                  completed.has(idx) 
                    ? 'bg-red-600 text-white' 
                    : 'bg-slate-800 text-slate-600 hover:bg-slate-700'
                }`}
              >
                <CheckCircle size={24} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainingView;