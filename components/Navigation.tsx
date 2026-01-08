import React from 'react';
import { LayoutDashboard, Dumbbell, BookOpen, MessageCircle, User, Utensils } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: AppView.DASHBOARD, icon: LayoutDashboard, label: 'Agoge' },
    { view: AppView.TRAINING, icon: Dumbbell, label: 'Arena' },
    { view: AppView.NUTRITION, icon: Utensils, label: 'Mensa' },
    { view: AppView.STUDY, icon: BookOpen, label: 'Strategia' },
    { view: AppView.MASTER, icon: MessageCircle, label: 'Oracolo' },
    { view: AppView.PROFILE, icon: User, label: 'Oplita' },
  ];

  return (
    <>
      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-red-900/30 md:hidden z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                currentView === item.view ? 'text-red-600' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <item.icon size={20} />
              <span className="text-[9px] uppercase tracking-widest font-bold">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Desktop Sidebar (Left) */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-slate-950 border-r border-red-900/30 z-50">
        <div className="p-6 border-b border-red-900/30">
            <h1 className="text-2xl font-serif text-red-600 tracking-wider">SPARTA</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Protocollo Zenith</p>
        </div>
        <div className="flex-1 flex flex-col py-6 space-y-2">
            {navItems.map((item) => (
            <button
                key={item.view}
                onClick={() => setView(item.view)}
                className={`flex items-center px-6 py-3 space-x-4 transition-colors ${
                currentView === item.view 
                    ? 'bg-red-950/20 text-red-500 border-r-2 border-red-600' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
            >
                <item.icon size={22} />
                <span className="text-sm uppercase tracking-widest font-bold">{item.label}</span>
            </button>
            ))}
        </div>
      </aside>
    </>
  );
};

export default Navigation;