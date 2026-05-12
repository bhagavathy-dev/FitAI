import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Apple, Coffee, Flame, Droplets, Info } from 'lucide-react';

const macroData = [
  { name: 'Protein', value: 120, color: '#10b981' }, // emerald-500
  { name: 'Carbs', value: 250, color: '#0ea5e9' }, // sky-500
  { name: 'Fats', value: 65, color: '#f59e0b' }, // amber-500
];

export default function DietPlan() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Diet Plan</h1>
          <p className="text-zinc-400 mt-1">Your AI-generated daily nutrition</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black rounded-xl text-sm font-semibold hover:opacity-90 transition shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          Generate New Plan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Macros */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
          <h3 className="text-lg font-semibold text-white mb-6">Daily Macros</h3>
          <div className="h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-white">2,150</span>
              <span className="text-xs text-zinc-400">kcal left</span>
            </div>
          </div>
          
          <div className="space-y-4 mt-6">
            {macroData.map((macro, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: macro.color }} />
                  <span className="text-zinc-300 text-sm">{macro.name}</span>
                </div>
                <span className="text-white font-medium">{macro.value}g</span>
              </div>
            ))}
          </div>
        </div>

        {/* Meals */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-white">Today's Meals</h3>
          
          {[
            { type: 'Breakfast', time: '8:00 AM', name: 'Oatmeal & Berries', cal: 350, icon: Coffee, status: 'completed' },
            { type: 'Lunch', time: '1:00 PM', name: 'Grilled Chicken Salad', cal: 520, icon: Apple, status: 'current' },
            { type: 'Dinner', time: '7:30 PM', name: 'Salmon with Quinoa', cal: 650, icon: Flame, status: 'upcoming' },
          ].map((meal, i) => (
            <div key={i} className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
              meal.status === 'completed' ? 'bg-zinc-900 border-white/5 opacity-60' :
              meal.status === 'current' ? 'bg-gradient-to-r from-emerald-900/20 to-zinc-900 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.05)]' :
              'bg-zinc-900 border-white/5 hover:border-white/10'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${
                  meal.status === 'current' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-black text-zinc-400'
                }`}>
                  <meal.icon size={20} />
                </div>
                <div>
                  <p className="text-xs text-emerald-400 font-medium mb-1">{meal.type} • {meal.time}</p>
                  <p className="text-white font-semibold">{meal.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-white">{meal.cal}</p>
                <p className="text-xs text-zinc-500">kcal</p>
              </div>
            </div>
          ))}
          
          {/* Water Tracker */}
          <div className="p-5 rounded-xl bg-zinc-900 border border-sky-500/20 mt-6 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
             <div className="flex items-center justify-between relative z-10">
               <div className="flex items-center gap-3">
                 <div className="p-3 rounded-xl bg-sky-500/20 text-sky-400">
                   <Droplets size={20} />
                 </div>
                 <div>
                   <h4 className="text-white font-medium">Hydration Status</h4>
                   <p className="text-sm text-zinc-400">1.5L / 2.5L completed</p>
                 </div>
               </div>
               <button className="px-3 py-1.5 bg-sky-500/20 text-sky-400 rounded-lg text-sm font-medium hover:bg-sky-500/30 transition">
                 + Add 250ml
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
