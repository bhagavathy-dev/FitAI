import React from 'react';
import { Star, Calendar, Video, MessageSquare, MapPin } from 'lucide-react';

const doctors = [
  { name: 'Dr. Sarah Smith', spec: 'Cardiologist', rating: 4.9, reviews: 128, img: 'https://i.pravatar.cc/150?img=47', avail: 'Today' },
  { name: 'Dr. James Wilson', spec: 'Nutritionist', rating: 4.8, reviews: 93, img: 'https://i.pravatar.cc/150?img=12', avail: 'Tomorrow' },
  { name: 'Dr. Emily Chen', spec: 'General Physician', rating: 4.9, reviews: 215, img: 'https://i.pravatar.cc/150?img=5', avail: 'In 2 days' },
  { name: 'Dr. Michael Brown', spec: 'Psychiatrist', rating: 4.7, reviews: 64, img: 'https://i.pravatar.cc/150?img=33', avail: 'Next Week' },
];

export default function Doctors() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Doctor Connect</h1>
          <p className="text-zinc-400 mt-1">Consult with top medical professionals</p>
        </div>
        <div className="flex gap-2">
           <select className="bg-zinc-900 border border-white/10 text-sm rounded-xl px-4 py-2 text-white outline-none focus:border-emerald-500/50">
             <option>All Specialties</option>
             <option>Cardiologist</option>
             <option>Nutritionist</option>
             <option>General</option>
           </select>
        </div>
      </div>

      {/* Upcoming Appointment */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-900/30 to-zinc-900 border border-emerald-500/30 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full bg-emerald-500/5 -skew-x-12 translate-x-10" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src="https://i.pravatar.cc/150?img=47" alt="Dr. Sarah" className="w-16 h-16 rounded-full border-2 border-emerald-500/50" />
            <div>
              <span className="text-emerald-400 text-xs font-bold tracking-wider uppercase mb-1 block">Upcoming Consultation</span>
              <h3 className="text-xl font-bold text-white">Dr. Sarah Smith</h3>
              <p className="text-zinc-400 text-sm">Cardiologist Follow-up</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-white font-medium">Tomorrow</p>
              <p className="text-emerald-400 text-sm">10:00 AM - 10:30 AM</p>
            </div>
            <div className="flex gap-2">
              <button className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition backdrop-blur-md">
                <MessageSquare size={20} />
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <Video size={20} /> Join Call
              </button>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mt-8 mb-4">Recommended Doctors</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {doctors.map((doc, i) => (
          <div key={i} className="p-5 rounded-2xl bg-zinc-900 border border-white/5 hover:border-white/10 transition group">
            <div className="flex justify-between items-start mb-4">
              <img src={doc.img} alt={doc.name} className="w-14 h-14 rounded-full border border-zinc-700 group-hover:border-emerald-500/50 transition-colors" />
              <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-1 rounded text-amber-500 text-xs font-bold">
                <Star size={12} fill="currentColor" /> {doc.rating}
              </div>
            </div>
            <h4 className="text-lg font-bold text-white mb-0.5">{doc.name}</h4>
            <p className="text-sm text-zinc-400 mb-4">{doc.spec}</p>
            
            <div className="space-y-2 mb-5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Calendar size={14} className="text-emerald-500" /> Available: {doc.avail}
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin size={14} /> Video Consult / In-person
              </div>
            </div>
            
            <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/10 transition-colors">
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
