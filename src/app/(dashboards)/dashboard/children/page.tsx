"use client";

import { Baby, Plus } from 'lucide-react';

export default function ChildrenPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">My Children</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">View and manage profiles for all your enrolled children.</p>
        </div>
        <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
          <Plus className="w-5 h-5" />
          <span>Link Another Child</span>
        </button>
      </div>

      <div className="glass-panel p-16 text-center border-2 border-dashed border-surface-200 dark:border-surface-800 rounded-2xl">
        <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <Baby className="w-10 h-10 text-primary-600 dark:text-primary-400" />
        </div>
        <p className="text-xl font-bold text-surface-900 dark:text-surface-50 mb-2">No Linked Profiles</p>
        <p className="text-sm text-surface-500 max-w-md mx-auto">
          You currently have no children linked to your parent account. Please contact the school administrator or click 'Link Another Child' using their admission ID.
        </p>
      </div>
    </div>
  );
}
