import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Heart, Moon, Flame, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const activityData = [
  { time: '6am', steps: 0, cal: 0 },
  { time: '9am', steps: 2500, cal: 150 },
  { time: '12pm', steps: 4200, cal: 320 },
  { time: '3pm', steps: 6800, cal: 500 },
  { time: '6pm', steps: 8900, cal: 680 },
  { time: '9pm', steps: 10450, cal: 840 },
];

const sleepData = [
  { day: 'Mon', hours: 7.2 },
  { day: 'Tue', hours: 6.8 },
  { day: 'Wed', hours: 7.5 },
  { day: 'Thu', hours: 8.1 },
  { day: 'Fri', hours: 6.5 },
  { day: 'Sat', hours: 8.5 },
  { day: 'Sun', hours: 7.8 },
];

export default function DashboardHome() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Good Morning, Alex! 👋</h1>
          <p className="text-zinc-400 mt-1">Here is your daily health summary</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-zinc-900 border border-white/10 rounded-xl text-sm font-medium hover:bg-zinc-800 transition">
            Weekly Report
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black rounded-xl text-sm font-semibold hover:opacity-90 transition shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Log Activity
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Steps Taken', value: '10,450', unit: '/ 12,000', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-500/20' },
          { label: 'Calories Burned', value: '840', unit: 'kcal', icon: Flame, color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-500/20' },
          { label: 'Avg Heart Rate', value: '72', unit: 'bpm', icon: Heart, color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-500/20' },
          { label: 'Sleep Score', value: '85', unit: 'Good', icon: Moon, color: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-500/20' },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="p-5 rounded-2xl bg-zinc-900 border border-white/5 hover:border-white/10 transition-colors relative overflow-hidden group"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110`} />
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.border} border`}>
                <stat.icon className={stat.color} size={24} />
              </div>
            </div>
            <div>
              <p className="text-zinc-400 text-sm font-medium">{stat.label}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                <span className="text-sm font-medium text-zinc-500">{stat.unit}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Daily Activity</h3>
            <select className="bg-black border border-white/10 text-sm rounded-lg px-3 py-1.5 text-zinc-300 outline-none focus:border-emerald-500/50">
              <option>Today</option>
              <option>Yesterday</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="time" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="steps" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSteps)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights & Tasks */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-b from-emerald-900/20 to-zinc-900 border border-emerald-500/20 relative overflow-hidden">
            <div className="absolute -right-6 -top-6 text-emerald-500/10">
              <Zap size={100} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-emerald-400" size={20} />
              <h3 className="text-lg font-semibold text-white">AI Health Insight</h3>
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed relative z-10">
              You've been active today! To reach your 12,000 step goal, a 15-minute evening walk will be perfect. Your heart rate recovery is excellent.
            </p>
            <button className="mt-4 text-emerald-400 text-sm font-medium flex items-center gap-1 hover:text-emerald-300 transition-colors">
              View full analysis <ChevronRight size={16} />
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Daily Tasks</h3>
            <div className="space-y-3">
              {[
                { title: 'Morning Yoga (15m)', done: true },
                { title: 'Drink 2L Water', done: true },
                { title: 'Take Vitamin D', done: false },
                { title: 'Evening Walk', done: false },
              ].map((task, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${task.done ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-black border-white/5'} transition-colors cursor-pointer hover:border-white/10`}>
                  <CheckCircle2 size={20} className={task.done ? 'text-emerald-500' : 'text-zinc-600'} />
                  <span className={`text-sm ${task.done ? 'text-zinc-300 line-through decoration-zinc-600' : 'text-zinc-200'}`}>{task.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
