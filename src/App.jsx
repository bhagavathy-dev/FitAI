import React, { useState } from 'react';
import { 
  Home, Users, Utensils, Dumbbell, Flower2, Pill, 
  Stethoscope, BarChart3, Bot, CalendarDays, Bell, Search, Menu
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardHome from './components/DashboardHome';
import ChatbotWidget from './components/ChatbotWidget';
import UserProfile from './components/UserProfile';
import DietPlan from './components/DietPlan';
import Workouts from './components/Workouts';
import Meditation from './components/Meditation';
import Medication from './components/Medication';
import Doctors from './components/Doctors';
import Analytics from './components/Analytics';
import Tasks from './components/Tasks';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#09090b]">
          {activeTab === 'home' && <DashboardHome />}
          {activeTab === 'users' && <UserProfile />}
          {activeTab === 'diet' && <DietPlan />}
          {activeTab === 'exercise' && <Workouts />}
          {activeTab === 'meditation' && <Meditation />}
          {activeTab === 'medication' && <Medication />}
          {activeTab === 'doctors' && <Doctors />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'scheduler' && <Tasks />}
        </main>
      </div>

      {/* AI Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
}

export default App;
