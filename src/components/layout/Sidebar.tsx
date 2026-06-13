"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CalendarDays, 
  CreditCard,
  LogOut
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const getLinks = () => {
    const base = [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }
    ];

    if (user?.role === 'admin') {
      base.push(
        { name: 'Students', href: '/dashboard/students', icon: Users },
        { name: 'Academics', href: '/dashboard/academics', icon: BookOpen },
        { name: 'Timetable', href: '/dashboard/timetable', icon: CalendarDays },
        { name: 'Finance', href: '/dashboard/finance', icon: CreditCard }
      );
    }
    
    return base;
  };

  const links = getLinks();

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full min-h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-400">School Pro</h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          
          return (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
