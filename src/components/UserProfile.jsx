import React from 'react';
import { User, Mail, Phone, MapPin, Shield, Edit3, Settings } from 'lucide-react';

export default function UserProfile() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">User Profile</h1>
          <p className="text-zinc-400 mt-1">Manage your personal information and preferences</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black rounded-xl text-sm font-semibold hover:opacity-90 transition shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2">
          <Edit3 size={16} /> Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-24 h-24 rounded-full border-4 border-zinc-800" />
            <button className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 text-black rounded-full hover:bg-emerald-400 transition">
              <Edit3 size={14} />
            </button>
          </div>
          <h2 className="text-xl font-bold text-white">Alex Johnson</h2>
          <p className="text-emerald-400 text-sm font-medium mb-4">Premium Member</p>
          
          <div className="w-full grid grid-cols-2 gap-4 mt-4">
            <div className="p-3 bg-black rounded-xl border border-white/5">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Weight</p>
              <p className="text-white font-semibold">72 kg</p>
            </div>
            <div className="p-3 bg-black rounded-xl border border-white/5">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Height</p>
              <p className="text-white font-semibold">178 cm</p>
            </div>
            <div className="p-3 bg-black rounded-xl border border-white/5">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Age</p>
              <p className="text-white font-semibold">28</p>
            </div>
            <div className="p-3 bg-black rounded-xl border border-white/5">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Blood</p>
              <p className="text-white font-semibold">O+</p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition">
                <div className="p-2.5 bg-black rounded-lg text-emerald-400">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm text-zinc-400">Email Address</p>
                  <p className="text-white font-medium">alex.j@example.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition">
                <div className="p-2.5 bg-black rounded-lg text-emerald-400">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-sm text-zinc-400">Phone Number</p>
                  <p className="text-white font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition">
                <div className="p-2.5 bg-black rounded-lg text-emerald-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm text-zinc-400">Location</p>
                  <p className="text-white font-medium">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-6">Account Settings</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-black hover:border-emerald-500/30 transition group">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-zinc-400 group-hover:text-emerald-400 transition" />
                  <span className="text-zinc-200 font-medium">Security & Privacy</span>
                </div>
                <Edit3 size={16} className="text-zinc-600" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-black hover:border-emerald-500/30 transition group">
                <div className="flex items-center gap-3">
                  <Settings size={18} className="text-zinc-400 group-hover:text-emerald-400 transition" />
                  <span className="text-zinc-200 font-medium">App Preferences</span>
                </div>
                <Edit3 size={16} className="text-zinc-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
