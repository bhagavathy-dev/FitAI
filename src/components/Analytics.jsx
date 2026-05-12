import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ArrowUpRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const weightData = [
  { month: 'Jan', weight: 75 },
  { month: 'Feb', weight: 74.5 },
  { month: 'Mar', weight: 73.8 },
  { month: 'Apr', weight: 73 },
  { month: 'May', weight: 72.5 },
  { month: 'Jun', weight: 72 },
];

const activityVsCal = [
  { day: 'M', activity: 45, cal: 2100 },
  { day: 'T', activity: 60, cal: 2400 },
  { day: 'W', activity: 30, cal: 1900 },
  { day: 'T', activity: 80, cal: 2600 },
  { day: 'F', activity: 45, cal: 2200 },
  { day: 'S', activity: 90, cal: 2800 },
  { day: 'S', activity: 20, cal: 2000 },
];

export default function Analytics() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Analytics & Reports</h1>
          <p className="text-zinc-400 mt-1">Deep dive into your health metrics</p>
        </div>
        <select className="bg-zinc-900 border border-white/10 text-sm rounded-xl px-4 py-2 text-white outline-none focus:border-emerald-500/50">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Weight Change', value: '-3 kg', trend: 'down', text: 'vs last 6 months', color: 'text-emerald-400' },
          { label: 'Active Calories', value: '3,450', trend: 'up', text: 'vs last week', color: 'text-cyan-400' },
          { label: 'Workout Consistency', value: '85%', trend: 'flat', text: 'vs last month', color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="p-5 rounded-2xl bg-zinc-900 border border-white/5">
            <p className="text-zinc-400 text-sm font-medium mb-2">{stat.label}</p>
            <div className="flex items-end gap-3">
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              <div className={`flex items-center gap-1 text-xs font-semibold mb-1 ${
                stat.trend === 'up' ? 'text-emerald-400' : stat.trend === 'down' ? 'text-emerald-400' : 'text-zinc-400'
              }`}>
                {stat.trend === 'up' ? <TrendingUp size={14} /> : stat.trend === 'down' ? <TrendingDown size={14} /> : <Minus size={14} />}
                {stat.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Weight Trend */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Weight Trend</h3>
            <button className="text-emerald-400 text-sm hover:underline flex items-center gap-1">
              View Details <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#000' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity vs Calories */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Activity vs Intake</h3>
            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyan-500"></div> Mins</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Kcal</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityVsCal} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="day" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                  cursor={{ fill: '#27272a', opacity: 0.4 }}
                />
                <Bar yAxisId="left" dataKey="activity" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={8} />
                <Bar yAxisId="right" dataKey="cal" fill="#f97316" radius={[4, 4, 0, 0]} barSize={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
