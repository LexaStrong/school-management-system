"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CalendarDays, 
  CreditCard,
  LogOut,
  X,
  School,
  ClipboardList,
  Settings,
  Activity,
  UserCircle,
  FileText,
  MessageSquare,
  ShieldCheck,
  Baby
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const getLinks = () => {
    const base = [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }
    ];

    if (user?.role === 'admin') {
      base.push(
        { name: 'Students', href: '/dashboard/students', icon: Users },
        { name: 'Admissions', href: '/dashboard/admissions', icon: ClipboardList },
        { name: 'Academics', href: '/dashboard/academics', icon: BookOpen },
        { name: 'Timetable', href: '/dashboard/timetable', icon: CalendarDays },
        { name: 'Finance', href: '/dashboard/finance', icon: CreditCard },
        { name: 'User Management', href: '/dashboard/users', icon: ShieldCheck },
        { name: 'Settings', href: '/dashboard/settings', icon: Settings },
        { name: 'Audit Logs', href: '/dashboard/audit', icon: Activity }
      );
    }
    
    if (user?.role === 'teacher') {
      base.push(
        { name: 'Classes', href: '/dashboard/classes', icon: BookOpen },
        { name: 'Attendance', href: '/dashboard/attendance', icon: ClipboardList },
        { name: 'Exams & Grades', href: '/dashboard/grades', icon: BookOpen },
        { name: 'Reports', href: '/dashboard/reports', icon: FileText }
      );
    }
    
    if (user?.role === 'student') {
      base.push(
        { name: 'Profile (SIS)', href: '/dashboard/settings', icon: UserCircle },
        { name: 'Attendance', href: '/dashboard/attendance', icon: ClipboardList },
        { name: 'Results', href: '/dashboard/results', icon: FileText },
        { name: 'Timetable', href: '/dashboard/timetable', icon: CalendarDays },
        { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare }
      );
    }

    if (user?.role === 'parent') {
      base.push(
        { name: 'Child Profiles', href: '/dashboard/children', icon: Baby },
        { name: 'Attendance', href: '/dashboard/attendance', icon: ClipboardList },
        { name: 'Results', href: '/dashboard/results', icon: FileText },
        { name: 'Fees & Mobile Money', href: '/dashboard/finance', icon: CreditCard },
        { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare }
      );
    }
    
    return base;
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-surface-900/50 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-surface-50 dark:bg-surface-900 border-r border-surface-200/50 dark:border-surface-800/50 
        transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:flex flex-col h-[100dvh]
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-surface-200/50 dark:border-surface-800/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-md">
              <School className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-500 dark:from-primary-400 dark:to-primary-300">
              EduManager
            </h1>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="md:hidden p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
          <div className="text-xs font-semibold text-surface-400 dark:text-surface-500 uppercase tracking-wider mb-4 px-2">
            Main Menu
          </div>
          
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/dashboard');
            
            return (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 font-medium' 
                    : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800/50 hover:text-surface-900 dark:hover:text-surface-50'
                }`}
              >
                <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-surface-400 group-hover:text-surface-600 dark:group-hover:text-surface-300'}`} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-surface-200/50 dark:border-surface-800/50">
          <button 
            onClick={() => {
              logout();
              setIsOpen(false);
              router.push('/');
            }}
            className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-xl text-surface-600 dark:text-surface-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors group"
          >
            <LogOut className="w-5 h-5 text-surface-400 group-hover:text-red-500" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
}
