"use client";

import { Users, ClipboardList, CheckCircle, Clock, XCircle, Search, Filter, Download, Plus } from 'lucide-react';

export default function AdmissionsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Admissions Pipeline</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Review pending applications and manage enrollment cycles.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
            <Plus className="w-5 h-5" />
            <span>New Application</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 border-primary-200/50 dark:border-primary-500/20 bg-primary-50/50 dark:bg-primary-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-primary-600 dark:text-primary-400">Total Applications</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">342</p>
            </div>
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400">
              <ClipboardList className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-amber-200/50 dark:border-amber-500/20 bg-amber-50/50 dark:bg-amber-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Under Review</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">45</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-emerald-200/50 dark:border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Approved</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">280</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-red-200/50 dark:border-red-500/20 bg-red-50/50 dark:bg-red-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-red-600 dark:text-red-400">Rejected</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">17</p>
            </div>
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
              <XCircle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search by applicant name..."
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <button className="ml-3 inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                <th className="px-6 py-4 font-medium">Applicant Name</th>
                <th className="px-6 py-4 font-medium">Applying For</th>
                <th className="px-6 py-4 font-medium">Date Submitted</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
              {[
                { id: '1', name: 'John Doe Jnr', class: 'JHS 1 (B7)', date: 'Oct 24, 2025', status: 'pending' },
                { id: '2', name: 'Sandra Osei', class: 'Primary 1 (B1)', date: 'Oct 23, 2025', status: 'approved' },
              ].map((app) => (
                <tr key={app.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{app.name}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                    {app.class}
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                    {app.date}
                  </td>
                  <td className="px-6 py-4">
                    {app.status === 'approved' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                        Approved
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                        Pending Review
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm">
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
