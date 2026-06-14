"use client";

import { Calendar, Plus, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useState } from 'react';

export default function TimetablePage() {
  const [currentWeek, setCurrentWeek] = useState('October 20th - October 26th');
  
  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Master Timetable</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Schedule classes, manage rooms, and view teacher availability.</p>
        </div>
        <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
          <Plus className="w-5 h-5" />
          <span>Add Schedule Block</span>
        </button>
      </div>

      <div className="glass-panel p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button className="p-2 border border-surface-200 dark:border-surface-700 rounded-lg text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-50 min-w-[220px] text-center">
              {currentWeek}
            </h2>
            <button className="p-2 border border-surface-200 dark:border-surface-700 rounded-lg text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex space-x-2">
            <select className="px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 outline-none focus:ring-2 focus:ring-primary-500/50">
              <option value="">Filter by Class</option>
              <option value="JHS1">JHS 1 (B7)</option>
              <option value="JHS2">JHS 2 (B8)</option>
            </select>
          </div>
        </div>

        <div className="p-16 text-center text-surface-500 border-2 border-dashed border-surface-200 dark:border-surface-800 rounded-2xl">
          <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-primary-600 dark:text-primary-400" />
          </div>
          <p className="text-xl font-bold text-surface-900 dark:text-surface-50 mb-2">Drag and Drop Scheduling</p>
          <p className="text-sm max-w-md mx-auto mb-6">
            The interactive grid scheduling module is currently being finalized. You will be able to seamlessly assign teachers, subjects, and rooms here.
          </p>
          <button className="px-6 py-2.5 bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300 rounded-xl font-medium hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
            Generate Automatic Timetable
          </button>
        </div>
      </div>
    </div>
  );
}
