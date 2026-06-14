import { Users, BookOpen, DollarSign, Activity, Bell, Library, CreditCard, RefreshCw, BarChart3, TrendingUp, PieChart } from 'lucide-react';
import { useState } from 'react';

export default function AdminDashboard({ user }: { user: any }) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const stats = [
    { name: 'Total Students', value: '1,240', icon: Users, color: 'text-primary-600 dark:text-primary-400', bg: 'bg-primary-100 dark:bg-primary-500/20' },
    { name: 'Active Staff', value: '86', icon: BookOpen, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-500/20' },
    { name: 'Revenue (MTD)', value: 'GHS 45,200', icon: DollarSign, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-500/20' },
    { name: 'Attendance Rate', value: '94%', icon: Activity, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-500/20' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">
            System Overview, <span className="text-gradient">{user?.firstName || 'Admin'}</span>
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Data-heavy insights and administrative control center.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="text-sm font-medium text-surface-700 dark:text-surface-300 bg-white dark:bg-surface-900 hover:bg-surface-50 dark:hover:bg-surface-800 px-4 py-2.5 rounded-xl border border-surface-200/50 dark:border-surface-700/50 transition-colors shadow-sm">
            Export Report
          </button>
          <button className="text-sm font-bold text-white bg-gradient-primary px-4 py-2.5 rounded-xl hover:shadow-lg transition-all hover:-translate-y-0.5 shadow-md">
            View Analytics
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.name} 
              className="glass-panel glass-panel-hover p-6 flex flex-col animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="flex items-center text-emerald-500 text-xs font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-md">
                  <TrendingUp className="w-3 h-3 mr-1" /> +2.4%
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500 dark:text-surface-400">{stat.name}</p>
                <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-surface-900 dark:text-surface-50">Enrollment & Revenue Trends</h3>
            <div className="flex space-x-2">
              <button className="p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg"><BarChart3 className="w-5 h-5" /></button>
              <button className="p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg"><PieChart className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="flex items-center justify-center h-80 text-surface-400 border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-xl bg-surface-50/50 dark:bg-surface-900/30">
            [Advanced Analytics Chart Area]
          </div>
        </div>
        
        <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          {/* Quick Stats / Data Tables */}
          <div className="glass-panel p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-surface-500 dark:text-surface-400 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'New Student Enrolled', time: '10 mins ago', user: 'Admin System' },
                { action: 'Fee Payment Processed', time: '1 hour ago', user: 'Acc. Dept' },
                { action: 'Attendance Report Generated', time: '3 hours ago', user: 'Mr. Osei' },
                { action: 'System Backup Complete', time: '5 hours ago', user: 'Auto' },
              ].map((log, i) => (
                <div key={i} className="flex items-start space-x-3 pb-3 border-b border-surface-100 dark:border-surface-800 last:border-0 last:pb-0">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary-500 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium text-surface-900 dark:text-surface-50">{log.action}</p>
                    <p className="text-xs text-surface-500">{log.user} • {log.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors">
              View Audit Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
