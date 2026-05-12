import React, { useState } from 'react';
import { Calendar as CalendarIcon, CheckCircle2, Circle, Clock, Plus } from 'lucide-react';

export default function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Morning Stretch (15m)', time: '7:00 AM', category: 'Fitness', done: true },
    { id: 2, title: 'Take Vitamin D Supplement', time: '8:30 AM', category: 'Health', done: true },
    { id: 3, title: 'Drink 1L Water', time: '12:00 PM', category: 'Nutrition', done: false },
    { id: 4, title: 'Afternoon Walk', time: '4:00 PM', category: 'Fitness', done: false },
    { id: 5, title: '10 Min Meditation', time: '9:00 PM', category: 'Wellness', done: false },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Fitness': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
      case 'Health': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'Nutrition': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Wellness': return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
      default: return 'text-zinc-400 bg-zinc-800 border-zinc-700';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Daily Schedule</h1>
          <p className="text-zinc-400 mt-1">Track your habits and health tasks</p>
        </div>
        <button className="px-4 py-2 bg-white text-black rounded-xl text-sm font-bold hover:bg-zinc-200 transition flex items-center gap-2">
          <Plus size={16} /> New Task
        </button>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden">
        {/* Date Header */}
        <div className="p-4 border-b border-white/5 bg-black/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <CalendarIcon size={20} />
            </div>
            <div>
              <h3 className="text-white font-semibold">Today</h3>
              <p className="text-xs text-zinc-400">Oct 24, 2024</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-white">
              {tasks.filter(t => t.done).length}<span className="text-zinc-500 text-lg">/{tasks.length}</span>
            </span>
            <p className="text-xs text-zinc-400">Tasks Completed</p>
          </div>
        </div>

        {/* Task List */}
        <div className="p-4 space-y-2">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                task.done 
                  ? 'bg-black/40 border-white/5' 
                  : 'bg-zinc-800/40 border-white/10 hover:border-white/20 hover:bg-zinc-800'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {task.done ? (
                  <CheckCircle2 size={24} className="text-emerald-500" />
                ) : (
                  <Circle size={24} className="text-zinc-500" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className={`text-base font-medium transition-colors ${
                  task.done ? 'text-zinc-500 line-through decoration-zinc-600' : 'text-zinc-100'
                }`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border font-semibold ${getCategoryColor(task.category)} ${task.done ? 'opacity-50' : ''}`}>
                    {task.category}
                  </span>
                  <span className={`flex items-center gap-1 text-xs font-medium ${task.done ? 'text-zinc-600' : 'text-zinc-400'}`}>
                    <Clock size={12} /> {task.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
