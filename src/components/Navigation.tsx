import React from 'react';
import { LayoutDashboard, FileText, Users, Settings, Bell } from 'lucide-react';
import { AppState } from '../types.ts';

interface HeaderProps {
  currentScreen: AppState['currentScreen'];
  onNavigate: (screen: AppState['currentScreen']) => void;
}

export function Header({ currentScreen, onNavigate }: HeaderProps) {
  return (
    <header className="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 border-b border-outline-variant/10">
      <div className="flex items-center gap-3">
        <span 
          className="text-xl font-extrabold bg-gradient-to-br from-primary to-primary-container bg-clip-text text-transparent cursor-pointer"
          onClick={() => onNavigate('DASHBOARD')}
        >
          The Curator
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <nav className="flex gap-2">
          {[
            { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'INVOICES', label: 'Invoices', icon: FileText },
            { id: 'CLIENTS', label: 'Clients', icon: Users },
            { id: 'SETTINGS', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentScreen === item.id 
                  ? 'bg-primary/5 text-primary' 
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/10 cursor-pointer">
          <img 
            className="w-full h-full object-cover" 
            src="https://picsum.photos/seed/user123/100/100" 
            alt="User avatar" 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}

export function BottomNav({ currentScreen, onNavigate }: HeaderProps) {
  return (
    <nav className="md:hidden fixed bottom-4 left-4 right-4 bg-surface-container-lowest/80 backdrop-blur-2xl px-4 py-3 rounded-2xl shadow-xl shadow-primary/10 flex justify-around items-center border border-outline-variant/20 z-50">
      {[
        { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'INVOICES', label: 'Invoices', icon: FileText },
        { id: 'CLIENTS', label: 'Clients', icon: Users },
        { id: 'SETTINGS', label: 'Settings', icon: Settings },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id as any)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            currentScreen === item.id 
              ? 'text-primary scale-110' 
              : 'text-on-surface-variant'
          }`}
        >
          <item.icon size={20} />
          <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
