"use client";

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { ShieldCheck, UserPlus, Search, Filter, MoreVertical, Loader2, Edit, Trash2 } from 'lucide-react';

export default function UserManagementPage() {
  const { data: response, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      // Mocking for now since /api/users isn't strictly defined for full GET all yet
      return {
        users: [
          { id: '1', firstName: 'Kofi', lastName: 'Annan', email: 'kofi@edumanager.com', role: 'admin', isActive: true },
          { id: '2', firstName: 'Grace', lastName: 'Ofori', email: 'grace@edumanager.com', role: 'teacher', isActive: true },
          { id: '3', firstName: 'Emmanuel', lastName: 'Mensah', email: 'emma@edumanager.com', role: 'accountant', isActive: false },
        ]
      };
    }
  });

  const users = response?.users || [];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">User Management</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Manage staff accounts, roles, and system access permissions.</p>
        </div>
        <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
          <UserPlus className="w-5 h-5" />
          <span>Invite Staff</span>
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search users by name, email or role..."
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <button className="ml-3 inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                  <th className="px-6 py-4 font-medium">User Info</th>
                  <th className="px-6 py-4 font-medium">System Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                {users.map((u: any) => (
                  <tr key={u.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors group cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold uppercase shadow-sm">
                          {u.firstName[0]}{u.lastName[0]}
                        </div>
                        <div>
                          <p className="font-bold text-surface-900 dark:text-surface-50">{u.firstName} {u.lastName}</p>
                          <p className="text-xs text-surface-500 dark:text-surface-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium uppercase tracking-wider border ${
                        u.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400' :
                        u.role === 'teacher' ? 'bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-500/10 dark:text-primary-400' :
                        'bg-surface-100 text-surface-700 border-surface-200 dark:bg-surface-800 dark:text-surface-300'
                      }`}>
                        {u.role === 'admin' && <ShieldCheck className="w-3 h-3 mr-1" />}
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        u.isActive ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${u.isActive ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                        {u.isActive ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-surface-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
