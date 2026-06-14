"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { Bell, Search, Sun, Moon, Menu } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

interface HeaderProps {
  toggleSidebar?: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const { user } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="glass border-b border-surface-200/50 dark:border-surface-800/50 h-16 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
      <div className="flex items-center space-x-3">
        {toggleSidebar && (
          <button 
            onClick={toggleSidebar}
            className="p-2 -ml-2 text-surface-500 hover:text-surface-900 dark:text-surface-400 dark:hover:text-surface-50 md:hidden rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        
        <div className="hidden sm:flex items-center bg-surface-100/50 dark:bg-surface-800/50 rounded-xl px-3 py-2 w-64 lg:w-96 border border-surface-200/50 dark:border-surface-700/50 focus-within:ring-2 focus-within:ring-primary-500/50 transition-all">
          <Search className="w-4 h-4 text-surface-400" />
          <input 
            type="text" 
            placeholder="Search students, classes..." 
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none text-surface-900 dark:text-surface-50 placeholder-surface-400"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2 sm:space-x-4">
        {mounted && (
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 text-surface-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        )}

        <button className="p-2 text-surface-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-surface-900"></span>
        </button>
        
        <div className="flex items-center space-x-3 sm:border-l sm:border-surface-200 dark:sm:border-surface-800 sm:pl-4 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-surface-900 dark:text-surface-50 leading-tight">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-surface-500 dark:text-surface-400 capitalize mt-0.5">{user?.role}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold uppercase shadow-sm">
            {user?.firstName?.[0] || ''}{user?.lastName?.[0] || ''}
          </div>
        </div>
      </div>
    </header>
  );
}
