import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';

export default function Header({ sidebarOpen, setSidebarOpen }) {
  return (
    <header className="h-16 border-b border-white/10 bg-[#111113] flex items-center justify-between px-4 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 -ml-2 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden sm:flex items-center bg-black border border-white/10 rounded-full px-3 py-1.5 focus-within:border-emerald-500/50 transition-colors">
          <Search size={16} className="text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search workouts, meals..." 
            className="bg-transparent border-none outline-none text-sm text-zinc-200 ml-2 w-64 placeholder-zinc-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full text-zinc-400 hover:bg-white/5 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full"></span>
        </button>
        <div className="hidden sm:flex items-center gap-2 text-sm bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 px-3 py-1.5 rounded-full border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Excellent Health Status
        </div>
      </div>
    </header>
  );
}
