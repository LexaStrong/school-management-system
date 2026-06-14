"use client";

import { FileText, Download, BarChart2 } from 'lucide-react';

export default function TeacherReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Class Reports</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Generate and analyze academic performance reports for your assigned classes.</p>
        </div>
        <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
          <Download className="w-5 h-5" />
          <span>Export Analytics</span>
        </button>
      </div>

      <div className="glass-panel p-16 text-center border-2 border-dashed border-surface-200 dark:border-surface-800 rounded-2xl">
        <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <BarChart2 className="w-10 h-10 text-primary-600 dark:text-primary-400" />
        </div>
        <p className="text-xl font-bold text-surface-900 dark:text-surface-50 mb-2">Analytics Engine Initializing</p>
        <p className="text-sm text-surface-500 max-w-md mx-auto">
          The reporting engine requires more grading data to generate meaningful analytics. Start inputting scores in the Exams & Grades section.
        </p>
      </div>
    </div>
  );
}
