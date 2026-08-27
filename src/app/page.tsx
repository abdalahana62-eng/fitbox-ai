'use client';

import { useState, useEffect } from 'react';
import { Zap, Utensils, Dumbbell, Camera, BarChart3, Settings as SettingsIcon, Menu, X, LogOut } from 'lucide-react';
import { Dashboard } from '@/components/Dashboard';
import { Nutrition } from '@/components/Nutrition';
import { Workouts } from '@/components/Workouts';
import { Scan } from '@/components/Scan';
import { Progress } from '@/components/Progress';
import { Settings as SettingsPage } from '@/components/Settings';
import { Onboarding } from '@/components/Onboarding';
import { useOnboarding } from '@/hooks';

const tabs = [
  { id: 'dashboard', label: 'Home', icon: <Zap className="w-6 h-6" /> },
  { id: 'nutrition', label: 'Nutrition', icon: <Utensils className="w-6 h-6" /> },
  { id: 'workouts', label: 'Workouts', icon: <Dumbbell className="w-6 h-6" /> },
  { id: 'scan', label: 'Scan', icon: <Camera className="w-6 h-6" /> },
  { id: 'progress', label: 'Progress', icon: <BarChart3 className="w-6 h-6" /> },
];

export default function Home() {
  const { completed } = useOnboarding();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showMenu, setShowMenu] = useState(false);

  if (!completed) {
    return <Onboarding />;
  }

  return (
    <div className="min-h-screen bg-dark-500" dir={document.documentElement.dir}>
      {/* Main Content */}
      <main className="pb-24">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'nutrition' && <Nutrition />}
        {activeTab === 'workouts' && <Workouts />}
        {activeTab === 'scan' && <Scan />}
        {activeTab === 'progress' && <Progress />}
        {activeTab === 'settings' && <SettingsPage />}
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 lg:hidden bg-dark-500/95 backdrop-blur-sm border-t border-border z-50">
        <div className="grid grid-cols-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 py-3 px-2 transition-colors ${
                activeTab === tab.id
                  ? 'text-neon'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              {tab.icon}
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
          <button
            onClick={() => setShowMenu(true)}
            className={`flex flex-col items-center gap-1 py-3 px-2 transition-colors ${
              activeTab === 'settings' ? 'text-neon' : 'text-neutral-500 hover:text-white'
            }`}
          >
            <SettingsIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Settings</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <div className="fixed inset-0 bg-black/80 z-40 lg:hidden" onClick={() => setShowMenu(false)}>
          <div className="absolute bottom-0 left-0 right-0 bg-dark-500 rounded-t-2xl p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-white">Settings</h2>
              <button onClick={() => setShowMenu(false)} className="p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-3">
              <button onClick={() => { setActiveTab('settings'); setShowMenu(false); }} className="w-full flex items-center gap-3 p-4 bg-dark-100/50 rounded-xl text-left">
                <SettingsIcon className="w-6 h-6 text-neon" />
                <span className="font-medium text-white">Settings</span>
              </button>
              <button onClick={() => { setShowMenu(false); }} className="w-full flex items-center gap-3 p-4 bg-dark-100/50 rounded-xl text-left text-red-400">
                <LogOut className="w-6 h-6" />
                <span className="font-medium">Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}