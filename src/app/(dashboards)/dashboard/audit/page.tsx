"use client";

import { Activity, Search, Filter, Download } from 'lucide-react';

export default function AuditLogsPage() {
  const logs = [
    { id: 1, action: 'User Login', user: 'admin@edu.gh', role: 'admin', ip: '192.168.1.104', date: '2025-10-15 08:30:12', status: 'success' },
    { id: 2, action: 'Created Student Profile', user: 'admin@edu.gh', role: 'admin', ip: '192.168.1.104', date: '2025-10-15 09:15:00', status: 'success' },
    { id: 3, action: 'Failed Login Attempt', user: 'unknown', role: 'unknown', ip: '197.210.64.12', date: '2025-10-15 10:42:05', status: 'failure' },
    { id: 4, action: 'Updated Fee Structure', user: 'akosua.mensah@edu.gh', role: 'teacher', ip: '192.168.1.105', date: '2025-10-15 11:20:33', status: 'success' },
    { id: 5, action: 'Deleted Record', user: 'admin@edu.gh', role: 'admin', ip: '192.168.1.104', date: '2025-10-15 14:05:11', status: 'success' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">System Audit Logs</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Track and monitor all administrative and user activities across the platform.</p>
        </div>
        <button className="inline-flex items-center justify-center space-x-2 bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300 px-5 py-2.5 rounded-xl font-medium shadow-sm hover:bg-surface-200 dark:hover:bg-surface-700 transition-all">
          <Download className="w-5 h-5" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex flex-col sm:flex-row gap-4 justify-between bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search logs by action, user or IP..." 
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <button className="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                <th className="px-6 py-4 font-medium">Timestamp</th>
                <th className="px-6 py-4 font-medium">Action</th>
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">IP Address</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors group">
                  <td className="px-6 py-4 text-sm text-surface-500 dark:text-surface-400">{log.date}</td>
                  <td className="px-6 py-4 font-medium text-surface-900 dark:text-surface-50">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-surface-400" />
                      <span>{log.action}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-surface-600 dark:text-surface-300">
                    <div>
                      <span className="block">{log.user}</span>
                      <span className="text-xs text-surface-400 uppercase">{log.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-500 dark:text-surface-400">{log.ip}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      log.status === 'success' 
                        ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-500/20' 
                        : 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200/50 dark:border-red-500/20'
                    }`}>
                      {log.status}
                    </span>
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
