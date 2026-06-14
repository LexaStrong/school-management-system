"use client";

import { BookOpen, Users } from 'lucide-react';

export default function TeacherClassesPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">My Classes</h1>
        <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Manage the classes and subjects you are currently assigned to teach.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { id: 1, name: 'Primary 4 (B4)', subject: 'Mathematics', students: 35, time: 'Mon, Wed, Fri' },
          { id: 2, name: 'JHS 2 (B8)', subject: 'Integrated Science', students: 42, time: 'Tue, Thu' },
          { id: 3, name: 'Primary 6 (B6)', subject: 'English Language', students: 38, time: 'Mon, Thu, Fri' },
        ].map((cls) => (
          <div key={cls.id} className="glass-panel p-6 hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary-50 dark:bg-primary-500/10 rounded-xl text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300">
                {cls.time}
              </span>
            </div>
            <h3 className="text-xl font-bold text-surface-900 dark:text-surface-50">{cls.name}</h3>
            <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mt-1 mb-4">{cls.subject}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-surface-200/50 dark:border-surface-700/50">
              <div className="flex items-center text-surface-500 dark:text-surface-400">
                <Users className="w-4 h-4 mr-2" />
                <span className="text-sm">{cls.students} Students</span>
              </div>
              <button className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors">
                View Details &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
