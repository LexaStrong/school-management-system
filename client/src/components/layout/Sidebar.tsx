import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  DollarSign,
  MessageSquare,
  Settings,
  ChevronDown,
  ChevronRight,
  UserCheck,
  ClipboardList,
  FileText,
  TrendingUp,
  Shield,
  Package,
  Bus,
  Home,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import type { UserRole } from '../../types';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

interface NavItemConfig {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
  children?: Omit<NavItemConfig, 'children' | 'icon'>[];
}

const navItems: NavItemConfig[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ['admin', 'teacher', 'student', 'parent', 'accountant'],
  },
  {
    label: 'Students',
    path: '/students',
    icon: <GraduationCap className="w-5 h-5" />,
    roles: ['admin', 'teacher'],
    children: [
      { label: 'Directory', path: '/students', roles: ['admin', 'teacher'] },
      { label: 'Enrollment', path: '/students/enroll', roles: ['admin'] },
      { label: 'Attendance', path: '/students/attendance', roles: ['admin', 'teacher'] },
    ],
  },
  {
    label: 'Academics',
    path: '/academics',
    icon: <BookOpen className="w-5 h-5" />,
    roles: ['admin', 'teacher'],
    children: [
      { label: 'Subjects', path: '/academics/subjects', roles: ['admin'] },
      { label: 'Gradebook', path: '/academics/gradebook', roles: ['admin', 'teacher'] },
      { label: 'Report Cards', path: '/academics/reports', roles: ['admin', 'teacher'] },
      { label: 'Assessments', path: '/academics/assessments', roles: ['admin', 'teacher'] },
    ],
  },
  {
    label: 'Teachers',
    path: '/teachers',
    icon: <Users className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Timetable',
    path: '/timetable',
    icon: <Calendar className="w-5 h-5" />,
    roles: ['admin', 'teacher', 'student'],
  },
  {
    label: 'Finance',
    path: '/finance',
    icon: <DollarSign className="w-5 h-5" />,
    roles: ['admin', 'accountant'],
    children: [
      { label: 'Fee Structures', path: '/finance/fees', roles: ['admin', 'accountant'] },
      { label: 'Payments', path: '/finance/payments', roles: ['admin', 'accountant'] },
      { label: 'Expenses', path: '/finance/expenses', roles: ['admin', 'accountant'] },
      { label: 'Receipts', path: '/finance/receipts', roles: ['admin', 'accountant'] },
    ],
  },
  {
    label: 'Communication',
    path: '/communication',
    icon: <MessageSquare className="w-5 h-5" />,
    roles: ['admin', 'teacher', 'parent'],
    children: [
      { label: 'Announcements', path: '/communication/announcements', roles: ['admin', 'teacher'] },
      { label: 'Messages', path: '/communication/messages', roles: ['admin', 'teacher', 'parent'] },
    ],
  },
  {
    label: 'My Children',
    path: '/parent/children',
    icon: <UserCheck className="w-5 h-5" />,
    roles: ['parent'],
  },
  {
    label: 'My Grades',
    path: '/student/grades',
    icon: <ClipboardList className="w-5 h-5" />,
    roles: ['student'],
  },
  {
    label: 'My Attendance',
    path: '/student/attendance',
    icon: <FileText className="w-5 h-5" />,
    roles: ['student'],
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: <TrendingUp className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Users',
    path: '/users',
    icon: <Shield className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Inventory',
    path: '/inventory',
    icon: <Package className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Transport',
    path: '/operations/transport',
    icon: <Bus className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Hostels',
    path: '/operations/hostels',
    icon: <Home className="w-5 h-5" />,
    roles: ['admin'],
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: <Settings className="w-5 h-5" />,
    roles: ['admin'],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed }) => {
  const { user } = useAuthStore();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const filteredNav = navItems.filter((item) =>
    item.roles.includes(user?.role || 'student')
  );

  return (
    <aside
      className={clsx(
        'fixed left-0 top-0 h-screen bg-white border-r border-surface-200 flex flex-col transition-all duration-300 z-40',
        isCollapsed ? 'w-[72px]' : 'w-[260px]'
      )}
    >
      {/* Logo area */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-surface-200 shrink-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow shrink-0">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        {!isCollapsed && (
          <div className="animate-fade-in">
            <h1 className="text-base font-bold font-display text-surface-900 leading-tight">
              EduManager
            </h1>
            <p className="text-[10px] font-medium text-surface-400 uppercase tracking-wider">
              School System
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {filteredNav.map((item) => {
          const isActive =
            location.pathname === item.path ||
            location.pathname.startsWith(item.path + '/');
          const isExpanded = expandedItems.includes(item.label);
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.label}>
              {hasChildren ? (
                <button
                  onClick={() => toggleExpanded(item.label)}
                  className={clsx(
                    'sidebar-item w-full',
                    isActive && 'active'
                  )}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left text-sm">{item.label}</span>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-surface-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-surface-400" />
                      )}
                    </>
                  )}
                </button>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    clsx('sidebar-item', isActive && 'active')
                  }
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!isCollapsed && (
                    <span className="text-sm">{item.label}</span>
                  )}
                </NavLink>
              )}

              {/* Submenu */}
              {hasChildren && isExpanded && !isCollapsed && (
                <div className="ml-8 mt-1 space-y-0.5 animate-slide-down">
                  {item.children!
                    .filter((child) =>
                      child.roles.includes(user?.role || 'student')
                    )
                    .map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          clsx(
                            'block px-3 py-2 rounded-lg text-sm transition-colors',
                            isActive
                              ? 'text-primary-700 bg-primary-50 font-medium'
                              : 'text-surface-500 hover:text-surface-700 hover:bg-surface-50'
                          )
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom section */}
      {!isCollapsed && (
        <div className="p-4 border-t border-surface-200">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-surface-50">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
              {user?.firstName?.[0]}
              {user?.lastName?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-surface-800 truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-surface-400 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
