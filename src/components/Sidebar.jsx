import React from 'react';
import { 
  Home, Users, Utensils, Dumbbell, Flower2, Pill, 
  Stethoscope, BarChart3, Bot, CalendarDays, X
} from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'users', label: 'User Profile', icon: Users },
  { id: 'diet', label: 'Diet Plan', icon: Utensils },
  { id: 'exercise', label: 'Workouts', icon: Dumbbell },
  { id: 'meditation', label: 'Meditation', icon: Flower2 },
  { id: 'medication', label: 'Medication', icon: Pill },
  { id: 'doctors', label: 'Doctors', icon: Stethoscope },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'scheduler', label: 'Tasks', icon: CalendarDays },
];

export default function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <div className={`
        fixed md:static inset-y-0 left-0 z-30 w-64 bg-[#111113] border-r border-white/10 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'}
        flex flex-col
      `}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center font-bold text-black">Z</div>
            {(isOpen || window.innerWidth >= 768) && (
              <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500 transition-opacity duration-300 ${!isOpen ? 'md:hidden' : ''}`}>ZyroFit</span>
            )}
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-zinc-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1 scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 768) setIsOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400' 
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                  }
                `}
                title={!isOpen ? item.label : ''}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-500 rounded-r-full" />
                )}
                <Icon size={20} className={`shrink-0 ${isActive ? 'text-emerald-400' : 'group-hover:text-zinc-300'}`} />
                <span className={`font-medium transition-opacity duration-300 ${!isOpen ? 'md:hidden' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-10 h-10 rounded-full border border-zinc-700" />
            <div className={`flex flex-col transition-opacity duration-300 ${!isOpen ? 'md:hidden' : ''}`}>
              <span className="text-sm font-semibold text-white">Alex Johnson</span>
              <span className="text-xs text-zinc-500">Premium Plan</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
