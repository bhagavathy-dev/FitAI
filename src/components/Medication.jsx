import React from 'react';
import { Pill, CheckCircle2, Clock, AlertCircle, Plus } from 'lucide-react';

export default function Medication() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Medication Tracking</h1>
          <p className="text-zinc-400 mt-1">Manage your prescriptions and reminders</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black rounded-xl text-sm font-semibold hover:opacity-90 transition shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2">
          <Plus size={18} /> Add Medication
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4">Today's Schedule</h3>
          
          {[
            { name: 'Vitamin D3', dose: '1000 IU', time: '8:00 AM', status: 'taken', type: 'Supplement', instruction: 'After breakfast' },
            { name: 'Lisinopril', dose: '10 mg', time: '1:00 PM', status: 'pending', type: 'Prescription', instruction: 'With food' },
            { name: 'Omega-3', dose: '1 Capsule', time: '8:00 PM', status: 'upcoming', type: 'Supplement', instruction: 'Before sleep' },
          ].map((med, i) => (
            <div key={i} className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
              med.status === 'taken' ? 'bg-zinc-900 border-emerald-500/20' :
              med.status === 'pending' ? 'bg-gradient-to-r from-amber-500/10 to-zinc-900 border-amber-500/30' :
              'bg-zinc-900 border-white/5'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${
                  med.status === 'taken' ? 'bg-emerald-500/10 text-emerald-500' :
                  med.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                  'bg-black text-zinc-400'
                }`}>
                  <Pill size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white font-semibold text-lg">{med.name}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider bg-white/10 text-zinc-400 font-medium">
                      {med.type}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-sm">{med.dose} • {med.instruction}</p>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-300">
                  <Clock size={14} className={med.status === 'pending' ? 'text-amber-500' : ''} /> {med.time}
                </div>
                {med.status === 'taken' ? (
                  <span className="flex items-center gap-1 text-xs text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-1 rounded">
                    <CheckCircle2 size={14} /> Taken
                  </span>
                ) : med.status === 'pending' ? (
                  <button className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold rounded transition">
                    Mark Taken
                  </button>
                ) : (
                  <span className="text-xs text-zinc-500 font-medium bg-black px-2 py-1 rounded">Upcoming</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Adherence Rate</h3>
            <div className="flex items-center justify-center py-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="56" className="stroke-white/5" strokeWidth="12" fill="none" />
                  <circle cx="64" cy="64" r="56" className="stroke-emerald-500" strokeWidth="12" fill="none" strokeDasharray="351" strokeDashoffset="35" strokeLinecap="round" />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-bold text-white">90%</span>
                  <span className="text-xs text-zinc-400">This Month</span>
                </div>
              </div>
            </div>
            <div className="mt-2 text-center text-sm text-zinc-400">
              You've missed 2 doses this month. Great job staying consistent!
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-500/10 to-zinc-900 border border-rose-500/20 flex gap-3">
            <AlertCircle className="text-rose-400 shrink-0" size={20} />
            <div>
              <h4 className="text-rose-400 font-semibold text-sm mb-1">Refill Reminder</h4>
              <p className="text-zinc-300 text-xs leading-relaxed">Your Lisinopril prescription is running low (4 days left). Would you like to request a refill from Dr. Smith?</p>
              <button className="mt-3 px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 text-xs font-semibold rounded-lg transition">
                Request Refill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
