import React, { useState } from 'react';
import { clsx } from 'clsx';
import {
  Menu,
  Bell,
  Search,
  Sun,
  Moon,
  LogOut,
  User,
  ChevronDown,
  Settings,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Avatar } from '../ui/Badge';

interface HeaderProps {
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isSidebarCollapsed,
  onToggleSidebar,
}) => {
  const { user, logout } = useAuthStore();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  // Mock notifications
  const notifications = [
    { id: 1, title: 'New student enrolled', time: '2 minutes ago', unread: true },
    { id: 2, title: 'Fee payment received — GH₵500', time: '1 hour ago', unread: true },
    { id: 3, title: 'Attendance report ready', time: '3 hours ago', unread: false },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header
      className={clsx(
        'fixed top-0 right-0 h-16 bg-white/80 backdrop-blur-xl border-b border-surface-200 flex items-center justify-between px-6 z-30 transition-all duration-300',
        isSidebarCollapsed ? 'left-[72px]' : 'left-[260px]'
      )}
    >
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-surface-500 hover:bg-surface-100 hover:text-surface-700 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search bar */}
        <div className="hidden md:flex items-center relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              type="text"
              placeholder="Search students, teachers, classes..."
              className="w-80 pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm text-surface-700 placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 focus:bg-white transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded text-[10px] font-medium bg-surface-200 text-surface-500">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Mobile search */}
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="md:hidden p-2 rounded-xl text-surface-500 hover:bg-surface-100 transition-colors"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-surface-500 hover:bg-surface-100 hover:text-surface-700 transition-colors"
          aria-label="Toggle dark mode"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsProfileOpen(false);
            }}
            className="p-2 rounded-xl text-surface-500 hover:bg-surface-100 hover:text-surface-700 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-danger-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-slow">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {isNotificationsOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-glass-lg border border-surface-200 overflow-hidden animate-slide-down z-50">
              <div className="px-4 py-3 border-b border-surface-200 flex items-center justify-between">
                <h3 className="font-semibold text-sm text-surface-800">Notifications</h3>
                <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                  Mark all read
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={clsx(
                      'px-4 py-3 border-b border-surface-100 hover:bg-surface-50 cursor-pointer transition-colors',
                      notif.unread && 'bg-primary-50/50'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      {notif.unread && (
                        <span className="w-2 h-2 bg-primary-500 rounded-full mt-1.5 shrink-0" />
                      )}
                      <div className={clsx(!notif.unread && 'ml-5')}>
                        <p className="text-sm text-surface-700">{notif.title}</p>
                        <p className="text-xs text-surface-400 mt-0.5">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-surface-200">
                <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium py-1">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-surface-200 mx-1" />

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotificationsOpen(false);
            }}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-surface-100 transition-colors"
          >
            <Avatar
              name={`${user?.firstName || 'A'} ${user?.lastName || 'U'}`}
              src={user?.avatarUrl}
              size="sm"
            />
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-surface-800 leading-tight">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[11px] text-surface-400 capitalize">{user?.role}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-surface-400" />
          </button>

          {/* Profile dropdown menu */}
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-glass-lg border border-surface-200 overflow-hidden animate-slide-down z-50">
              <div className="p-4 border-b border-surface-200">
                <p className="font-medium text-sm text-surface-800">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-surface-400 mt-0.5">{user?.email}</p>
              </div>
              <div className="py-1">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-surface-600 hover:bg-surface-50 transition-colors">
                  <User className="w-4 h-4" />
                  My Profile
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-surface-600 hover:bg-surface-50 transition-colors">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
              <div className="py-1 border-t border-surface-200">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger-600 hover:bg-danger-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
