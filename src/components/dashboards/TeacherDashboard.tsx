import { BookOpen, Users, ClipboardCheck, MessageSquare, Plus, MoreVertical, FileSignature } from 'lucide-react';
import Link from 'next/link';

export default function TeacherDashboard({ user }: { user: any }) {
  const classes = [
    { name: 'Mathematics', grade: 'JHS 2 (B8)', students: 35, color: 'bg-primary-600', pattern: 'bg-primary-500', nextClass: '10:00 AM' },
    { name: 'Integrated Science', grade: 'Primary 6 (B6)', students: 32, color: 'bg-emerald-600', pattern: 'bg-emerald-500', nextClass: '11:30 AM' },
    { name: 'English Language', grade: 'JHS 1 (B7)', students: 28, color: 'bg-purple-600', pattern: 'bg-purple-500', nextClass: 'Tomorrow' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header section similar to Google Classroom */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-surface-200/50 dark:border-surface-800/50">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Classes</h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">Manage your active classes, assignments, and grades.</p>
        </div>
        <button className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
          <Plus className="w-5 h-5" />
          <span>Create Class</span>
        </button>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls, idx) => (
          <div key={idx} className="glass-panel overflow-hidden group border-none hover:shadow-xl transition-all duration-300">
            {/* Top Banner */}
            <div className={`h-28 ${cls.color} relative p-4 flex flex-col justify-between overflow-hidden`}>
              {/* Pattern effect */}
              <div className={`absolute inset-0 opacity-20 ${cls.pattern}`} style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
              <div className="relative z-10 flex justify-between items-start text-white">
                <div>
                  <h3 className="font-bold text-xl hover:underline cursor-pointer">{cls.name}</h3>
                  <p className="text-sm opacity-90">{cls.grade}</p>
                </div>
                <button className="p-1.5 hover:bg-white/20 rounded-full transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Class Info */}
            <div className="p-4 bg-white dark:bg-surface-900 h-32 flex flex-col justify-between">
              <div className="flex items-center text-sm text-surface-600 dark:text-surface-400">
                <Users className="w-4 h-4 mr-2" />
                <span>{cls.students} Students</span>
                <span className="mx-2">•</span>
                <span>Next: {cls.nextClass}</span>
              </div>
              <div className="flex items-center space-x-3 pt-4 border-t border-surface-100 dark:border-surface-800">
                <Link href="/dashboard/attendance" className="flex-1 flex items-center justify-center space-x-2 p-2 hover:bg-surface-50 dark:hover:bg-surface-800 rounded-lg text-sm font-medium text-surface-700 dark:text-surface-300 transition-colors">
                  <ClipboardCheck className="w-4 h-4 text-emerald-500" />
                  <span>Attendance</span>
                </Link>
                <Link href="/dashboard/grades" className="flex-1 flex items-center justify-center space-x-2 p-2 hover:bg-surface-50 dark:hover:bg-surface-800 rounded-lg text-sm font-medium text-surface-700 dark:text-surface-300 transition-colors">
                  <FileSignature className="w-4 h-4 text-primary-500" />
                  <span>Grade</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* To Review / Tasks Section */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-surface-900 dark:text-surface-50 mb-4">To Review</h2>
        <div className="glass-panel p-0 divide-y divide-surface-200/50 dark:divide-surface-700/50">
          {[
            { title: 'Algebra Midterm Exam', class: 'JHS 2 (B8) Mathematics', due: 'Due yesterday', submitted: 32, total: 35 },
            { title: 'Science Project Drafts', class: 'Primary 6 (B6) Science', due: 'Due today', submitted: 28, total: 32 },
          ].map((task, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between hover:bg-surface-50/50 dark:hover:bg-surface-800/30 cursor-pointer transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-surface-900 dark:text-surface-50">{task.title}</p>
                  <p className="text-sm text-surface-500">{task.class} • <span className="text-red-500">{task.due}</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-surface-900 dark:text-surface-50">{task.submitted} / {task.total}</p>
                <p className="text-xs text-surface-500">Submitted</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
