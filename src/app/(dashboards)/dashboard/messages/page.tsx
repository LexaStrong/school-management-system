"use client";

import { MessageSquare, Edit } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto h-[calc(100vh-120px)] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Messages</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Communicate with teachers, administrators, and staff.</p>
        </div>
        <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
          <Edit className="w-5 h-5" />
          <span>New Message</span>
        </button>
      </div>

      <div className="glass-panel flex-1 flex items-center justify-center border-2 border-dashed border-surface-200 dark:border-surface-800 rounded-2xl">
        <div className="text-center">
          <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-10 h-10 text-primary-600 dark:text-primary-400" />
          </div>
          <p className="text-xl font-bold text-surface-900 dark:text-surface-50 mb-2">No Conversations Yet</p>
          <p className="text-sm text-surface-500 max-w-sm mx-auto">
            Your inbox is empty. Start a new conversation to communicate securely within the school network.
          </p>
        </div>
      </div>
    </div>
  );
}
