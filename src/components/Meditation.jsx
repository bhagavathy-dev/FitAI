import React from 'react';
import { Flower2, Headphones, Wind, Moon, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Meditation() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Meditation & Wellness</h1>
          <p className="text-zinc-400 mt-1">Find your inner peace and track your mindfulness</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Session */}
        <div className="relative overflow-hidden rounded-3xl p-8 border border-indigo-500/30 bg-gradient-to-br from-indigo-900/40 to-black group">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-colors duration-700" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <Flower2 className="text-indigo-400" size={24} />
              <span className="text-indigo-400 font-semibold tracking-wide">DAILY CALM</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Morning Clarity</h2>
            <p className="text-zinc-300 max-w-md mb-8 leading-relaxed">Start your day with a clear mind. A 10-minute guided session focusing on breath and intention setting.</p>
            
            <button className="flex items-center gap-3 px-6 py-3.5 bg-indigo-500 text-white rounded-xl font-bold hover:bg-indigo-400 transition shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              <Play size={20} fill="currentColor" /> Begin Session
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 rounded-3xl bg-zinc-900 border border-white/5 flex flex-col justify-center">
            <Wind className="text-cyan-400 mb-4" size={28} />
            <p className="text-zinc-400 text-sm font-medium">Mindful Minutes</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h3 className="text-4xl font-bold text-white">120</h3>
              <span className="text-zinc-500 text-sm">this week</span>
            </div>
          </div>
          <div className="p-6 rounded-3xl bg-zinc-900 border border-white/5 flex flex-col justify-center">
            <Moon className="text-purple-400 mb-4" size={28} />
            <p className="text-zinc-400 text-sm font-medium">Current Streak</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h3 className="text-4xl font-bold text-white">5</h3>
              <span className="text-zinc-500 text-sm">days</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mt-8 mb-4">Explore Practices</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Deep Sleep', desc: 'Drift into restorative sleep', icon: Moon, color: 'text-purple-400', bg: 'bg-purple-400/10' },
          { title: 'Focus Flow', desc: 'Enhance your concentration', icon: Headphones, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { title: 'Anxiety Relief', desc: 'Calm your nervous system', icon: Wind, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
        ].map((practice, i) => (
          <div key={i} className="p-5 rounded-2xl bg-zinc-900 border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${practice.bg} group-hover:scale-110 transition-transform`}>
              <practice.icon className={practice.color} size={24} />
            </div>
            <h4 className="text-lg font-semibold text-white mb-1">{practice.title}</h4>
            <p className="text-sm text-zinc-400">{practice.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
