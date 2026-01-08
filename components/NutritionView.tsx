import React from 'react';
import { DailyPlan } from '../types';
import { Utensils, Droplets, Leaf, Clock } from 'lucide-react';

interface NutritionViewProps {
  plan: DailyPlan;
}

const NutritionView: React.FC<NutritionViewProps> = ({ plan }) => {
  const { nutrition } = plan;

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="mb-8 border-l-4 border-green-600 pl-4">
        <h2 className="text-3xl font-serif text-green-500 mb-2">Mensa del Guerriero</h2>
        <p className="text-slate-400">Nutri il corpo per curare la pelle e forgiare i muscoli. Il cibo è la tua medicina.</p>
      </header>

      {/* Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
            <div className="text-2xl font-mono font-bold text-white">{nutrition.totalCalories}</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest">Kcal</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center col-span-2">
            <div className="text-lg font-mono font-bold text-white truncate">{nutrition.macros}</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest">Macro</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
             <div className="flex items-center justify-center gap-1 text-blue-400 font-bold text-lg">
                <Droplets size={16} /> {nutrition.hydration}
             </div>
            <div className="text-xs text-slate-500 uppercase tracking-widest">Acqua</div>
        </div>
      </div>

      {/* MTC Tip */}
      <div className="bg-emerald-900/10 border border-emerald-900/30 p-6 rounded-lg mb-8">
        <div className="flex items-start gap-3">
            <Leaf className="text-emerald-500 flex-shrink-0 mt-1" size={24} />
            <div>
                <h3 className="text-lg font-bold text-emerald-400 mb-2">Prescrizione MTC (Dermatite)</h3>
                <p className="text-slate-300 leading-relaxed">{nutrition.mtcTip}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {nutrition.supplements.map((sup, idx) => (
                        <span key={idx} className="px-3 py-1 bg-emerald-900/30 text-emerald-300 text-xs rounded border border-emerald-900/50 uppercase tracking-wider">
                            {sup}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </div>

      {/* Meals */}
      <div className="space-y-4">
        <h3 className="text-xl font-serif text-slate-200 mb-4">Razioni Giornaliere</h3>
        {nutrition.meals.map((meal, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 bg-slate-800 text-xs font-mono text-slate-400 rounded-bl">
                    <Clock size={12} className="inline mr-1" />{meal.timing}
                </div>
                <h4 className="text-lg font-bold text-slate-200 mb-2">{meal.name}</h4>
                <p className="text-sm text-slate-500 mb-4 italic">{meal.purpose}</p>
                <ul className="space-y-2">
                    {meal.items.map((item, i) => (
                        <li key={i} className="flex items-center text-slate-300 text-sm border-b border-slate-800/50 pb-2 last:border-0">
                            <div className="w-1.5 h-1.5 bg-green-600 rounded-full mr-3"></div>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        ))}
      </div>
    </div>
  );
};

export default NutritionView;