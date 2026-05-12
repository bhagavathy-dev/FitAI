import React from 'react';
import { Play, Pause, SkipForward, Clock, Activity, Target } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Workouts() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Workouts</h1>
          <p className="text-zinc-400 mt-1">Your personalized training schedule</p>
        </div>
      </div>

      {/* Featured Workout */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-black group">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
        
        <div className="relative z-20 p-8 md:p-10 flex flex-col justify-end min-h-[300px]">
          <span className="inline-block px-3 py-1 bg-emerald-500 text-black text-xs font-bold rounded-full mb-4 w-fit">
            RECOMMENDED FOR YOU
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">HIIT Cardio Blast</h2>
          <p className="text-zinc-300 max-w-md mb-6">A high-intensity workout to maximize calorie burn and boost cardiovascular health.</p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition">
              <Play size={18} fill="currentColor" /> Start Workout
            </button>
            <div className="flex items-center gap-2 text-zinc-300 text-sm font-medium bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
              <Clock size={16} className="text-emerald-400" /> 30 Min
            </div>
            <div className="flex items-center gap-2 text-zinc-300 text-sm font-medium bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
              <Activity size={16} className="text-emerald-400" /> High Intensity
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mt-8 mb-4">This Week's Program</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { day: 'Monday', title: 'Upper Body Strength', duration: '45m', type: 'Strength', done: true },
          { day: 'Wednesday', title: 'Core & Mobility', duration: '30m', type: 'Flexibility', done: false, active: true },
          { day: 'Friday', title: 'Lower Body Power', duration: '50m', type: 'Strength', done: false },
        ].map((workout, i) => (
          <motion.div 
            whileHover={{ y: -4 }}
            key={i} 
            className={`p-5 rounded-2xl border transition-all ${
              workout.active 
                ? 'bg-gradient-to-br from-zinc-900 to-black border-emerald-500/50 shadow-[0_4px_20px_rgba(16,185,129,0.1)]' 
                : 'bg-zinc-900 border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                workout.done ? 'bg-emerald-500/20 text-emerald-400' : 
                workout.active ? 'bg-emerald-500 text-black' : 'bg-white/10 text-zinc-400'
              }`}>
                {workout.day.toUpperCase()}
              </span>
              {workout.done && <Target size={16} className="text-emerald-500" />}
            </div>
            <h4 className="text-lg font-bold text-white mb-1">{workout.title}</h4>
            <div className="flex items-center gap-3 text-sm text-zinc-500 mt-4">
              <span className="flex items-center gap-1"><Clock size={14}/> {workout.duration}</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span className="flex items-center gap-1"><Activity size={14}/> {workout.type}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
