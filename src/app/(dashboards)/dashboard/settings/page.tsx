"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { User, Bell, Shield, Paintbrush, Save, Globe, Loader2, Camera } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState, useEffect, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import Image from 'next/image';

export default function SettingsPage() {
  const { user, login } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user?.avatarUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setAvatarPreview(user.avatarUrl || null);
    }
  }, [user]);

  const updateProfileMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        firstName,
        lastName,
        avatarUrl: avatarPreview
      };
      const res = await api.put('/users/profile', payload);
      return res.data;
    },
    onSuccess: (data) => {
      // Update global auth store with new user data
      const token = localStorage.getItem('token');
      if (token && data.user) {
        login(token, data.user);
      }
      alert('Profile updated successfully!');
    },
    onError: () => {
      alert('Failed to update profile. Please try again.');
    }
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (max 800KB)
    if (file.size > 800 * 1024) {
      alert('Image exceeds 800KB. Please choose a smaller file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => setMounted(true), []);

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">System Settings</h1>
        <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Manage your profile, preferences, and system configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation sidebar */}
        <div className="md:col-span-1 space-y-1">
          <button className="w-full flex items-center space-x-3 px-4 py-3 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-xl font-medium transition-colors">
            <User className="w-5 h-5" />
            <span>My Profile</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
            <Shield className="w-5 h-5" />
            <span>Security</span>
          </button>
          {user?.role === 'admin' && (
             <button className="w-full flex items-center space-x-3 px-4 py-3 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
              <Globe className="w-5 h-5" />
              <span>School Config</span>
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="md:col-span-3 space-y-6">
          <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-50 mb-6">Profile Information</h2>
            
            <div className="flex items-center space-x-6 mb-8">
              <div className="relative w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center text-white text-3xl font-bold shadow-lg overflow-hidden group">
                {avatarPreview ? (
                  <Image src={avatarPreview} alt="Avatar" layout="fill" objectFit="cover" />
                ) : (
                  <span>{firstName?.[0] || 'U'}</span>
                )}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity"
                >
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/png, image/jpeg, image/gif, image/webp" 
                  className="hidden" 
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 text-sm font-medium bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300 rounded-lg hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                >
                  Change Avatar
                </button>
                <p className="text-xs text-surface-500 mt-2">JPG, GIF or PNG. Max size of 800K</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">First Name</label>
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Last Name</label>
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  defaultValue={user?.email}
                  disabled
                  className="w-full px-4 py-2.5 bg-surface-100 dark:bg-surface-800 border border-surface-200/50 dark:border-surface-700/50 rounded-xl outline-none text-surface-500 cursor-not-allowed"
                />
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => updateProfileMutation.mutate()}
                disabled={updateProfileMutation.isPending}
                className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-6 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {updateProfileMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
