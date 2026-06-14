import { CreditCard, Library, Calendar, Activity, ChevronRight, Bell, FileText, CheckCircle2, MessageSquare } from 'lucide-react';

export default function StudentDashboard({ user }: { user: any }) {
  return (
    <div className="space-y-8 animate-fade-in max-w-lg mx-auto md:max-w-none">
      
      {/* Header section similar to modern banking apps */}
      <div className="flex items-center justify-between pb-2 border-b border-surface-200/50 dark:border-surface-800/50">
        <div>
          <p className="text-sm font-medium text-surface-500 dark:text-surface-400">Welcome back</p>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">{user?.firstName || 'Student'}</h1>
        </div>
        <button className="p-2 bg-surface-100 dark:bg-surface-800 rounded-full text-surface-600 dark:text-surface-300 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-surface-900"></span>
        </button>
      </div>

      {/* Main Balances / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Academic Card */}
        <div className="rounded-3xl p-6 bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-xl shadow-primary-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
            <Activity className="w-24 h-24" />
          </div>
          <p className="text-primary-100 text-sm font-medium mb-1">Current GPA</p>
          <h2 className="text-4xl font-bold mb-4">3.8<span className="text-lg text-primary-200 font-normal">/4.0</span></h2>
          <div className="flex items-center justify-between mt-8">
            <div className="text-sm">
              <p className="text-primary-200">Class Rank</p>
              <p className="font-semibold">Top 5%</p>
            </div>
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-sm font-medium transition-colors flex items-center">
              View Grades <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>

        {/* Attendance Card */}
        <div className="rounded-3xl p-6 bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
            <Calendar className="w-24 h-24" />
          </div>
          <p className="text-indigo-100 text-sm font-medium mb-1">Attendance</p>
          <h2 className="text-4xl font-bold mb-4">98%</h2>
          <div className="flex items-center justify-between mt-8">
            <div className="text-sm flex items-center text-indigo-100">
              <CheckCircle2 className="w-4 h-4 mr-1 text-indigo-300" />
              Perfect this week!
            </div>
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-sm font-medium transition-colors flex items-center">
              View Log <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions (Banking Style grid) */}
      <div>
        <h3 className="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-3 sm:gap-6">
          {[
            { name: 'Messages', icon: MessageSquare, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20' },
            { name: 'Homework', icon: Library, color: 'text-primary-600 dark:text-primary-400', bg: 'bg-primary-50 dark:bg-primary-500/10 hover:bg-primary-100 dark:hover:bg-primary-500/20' },
            { name: 'Timetable', icon: Calendar, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-500/10 hover:bg-purple-100 dark:hover:bg-purple-500/20' },
            { name: 'Reports', icon: FileText, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20' },
          ].map(action => (
            <button key={action.name} className="flex flex-col items-center justify-center space-y-2 group">
              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1 ${action.bg}`}>
                <action.icon className={`w-6 h-6 sm:w-7 sm:h-7 ${action.color}`} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-surface-600 dark:text-surface-300">{action.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity / Agenda */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-surface-900 dark:text-surface-50">Today's Agenda</h3>
          <button className="text-sm text-primary-600 dark:text-primary-400 font-medium">View All</button>
        </div>
        <div className="glass-panel rounded-3xl overflow-hidden divide-y divide-surface-100 dark:divide-surface-800">
          <div className="p-4 flex items-center justify-between hover:bg-surface-50/50 dark:hover:bg-surface-800/50 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-50 dark:bg-purple-500/10 rounded-xl flex flex-col items-center justify-center text-purple-600 dark:text-purple-400">
                <span className="text-xs font-bold">08:00</span>
                <span className="text-[10px] uppercase">AM</span>
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">Mathematics</p>
                <p className="text-sm text-surface-500">Room 302 • Mr. Osei</p>
              </div>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between hover:bg-surface-50/50 dark:hover:bg-surface-800/50 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-50 dark:bg-amber-500/10 rounded-xl flex flex-col items-center justify-center text-amber-600 dark:text-amber-400">
                <span className="text-xs font-bold">10:30</span>
                <span className="text-[10px] uppercase">AM</span>
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-50">Integrated Science</p>
                <p className="text-sm text-surface-500">Lab 1 • Mrs. Mensah</p>
              </div>
            </div>
          </div>
          <div className="p-6 text-center">
            <p className="text-sm text-surface-500">No more classes for today.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
