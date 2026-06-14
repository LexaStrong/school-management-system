"use client";

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, User, Phone, MapPin, Calendar, Activity, BookOpen } from 'lucide-react';
import { use } from 'react';

export default function StudentProfilePage() {
  const params = useParams();
  const id = params.id as string;

  const { data: response, isLoading } = useQuery({
    queryKey: ['student', id],
    queryFn: async () => {
      const res = await api.get(`/students/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  const student = response?.student;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in glass-panel p-8">
        <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-4">
          <User className="w-8 h-8 text-surface-400" />
        </div>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Student Not Found</h2>
        <p className="mt-2 text-surface-500 dark:text-surface-400 max-w-sm">We couldn't find the student record you're looking for. It may have been removed or doesn't exist.</p>
        <Link 
          href="/dashboard/students" 
          className="mt-6 inline-flex items-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Directory</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      <div className="flex items-center space-x-4">
        <Link 
          href="/dashboard/students" 
          className="p-2.5 bg-surface-50/50 dark:bg-surface-800/50 rounded-xl border border-surface-200/50 dark:border-surface-700/50 hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-50 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Student Profile</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Card */}
        <div className="glass-panel p-6 space-y-6 lg:col-span-1 h-fit">
          <div className="flex flex-col items-center text-center">
            <div className="w-28 h-28 rounded-full bg-gradient-primary flex items-center justify-center text-white text-4xl font-bold uppercase mb-4 shadow-lg ring-4 ring-white/50 dark:ring-surface-900/50">
              {student.user?.firstName?.[0] || ''}{student.user?.lastName?.[0] || ''}
            </div>
            <h2 className="text-xl font-bold text-surface-900 dark:text-surface-50">
              {student.user?.firstName} {student.user?.lastName}
            </h2>
            <p className="text-surface-500 dark:text-surface-400 font-medium mt-1">{student.admissionNumber}</p>
            <span className={`mt-3 inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium border ${
              student.status === 'active' 
                ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-500/20' 
                : 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200/50 dark:border-red-500/20'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-2 ${student.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
              {student.status}
            </span>
          </div>

          <div className="border-t border-surface-200/50 dark:border-surface-700/50 pt-6 space-y-4">
            <div className="flex items-center text-sm text-surface-700 dark:text-surface-300">
              <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center mr-3">
                <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-surface-500 dark:text-surface-400 mb-0.5">Current Class</p>
                <p className="font-medium">{student.currentClass?.name || 'Unassigned'}</p>
              </div>
            </div>
            
            <div className="flex items-center text-sm text-surface-700 dark:text-surface-300">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center mr-3">
                <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-surface-500 dark:text-surface-400 mb-0.5">Admitted</p>
                <p className="font-medium">{new Date(student.admissionDate).toLocaleDateString()}</p>
              </div>
            </div>

            {student.user?.email && (
              <div className="flex items-center text-sm text-surface-700 dark:text-surface-300">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mr-3">
                  <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-surface-500 dark:text-surface-400 mb-0.5">Email Address</p>
                  <p className="font-medium truncate max-w-[200px]">{student.user.email}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Tabs/Details */}
        <div className="lg:col-span-2 glass-panel overflow-hidden flex flex-col">
          {/* Tabs header */}
          <div className="flex border-b border-surface-200/50 dark:border-surface-700/50 overflow-x-auto custom-scrollbar">
            <button className="px-6 py-4 text-sm font-medium text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400 whitespace-nowrap bg-primary-50/50 dark:bg-primary-500/5">
              Personal Information
            </button>
            <button className="px-6 py-4 text-sm font-medium text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-50 hover:bg-surface-50/50 dark:hover:bg-surface-800/50 transition-colors whitespace-nowrap">
              Guardians
            </button>
            <button className="px-6 py-4 text-sm font-medium text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-50 hover:bg-surface-50/50 dark:hover:bg-surface-800/50 transition-colors whitespace-nowrap">
              Academic Record
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 md:p-8 flex-1">
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-6">Basic Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-6">
              <div className="bg-surface-50/50 dark:bg-surface-800/30 p-4 rounded-xl border border-surface-200/30 dark:border-surface-700/30">
                <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-1">Gender</p>
                <p className="text-sm font-medium text-surface-900 dark:text-surface-50 capitalize">{student.gender || 'Not specified'}</p>
              </div>
              <div className="bg-surface-50/50 dark:bg-surface-800/30 p-4 rounded-xl border border-surface-200/30 dark:border-surface-700/30">
                <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-1">Date of Birth</p>
                <p className="text-sm font-medium text-surface-900 dark:text-surface-50">
                  {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'Not specified'}
                </p>
              </div>
              <div className="bg-surface-50/50 dark:bg-surface-800/30 p-4 rounded-xl border border-surface-200/30 dark:border-surface-700/30">
                <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-1">Nationality</p>
                <p className="text-sm font-medium text-surface-900 dark:text-surface-50">{student.nationality}</p>
              </div>
              <div className="bg-surface-50/50 dark:bg-surface-800/30 p-4 rounded-xl border border-surface-200/30 dark:border-surface-700/30">
                <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-1">Blood Group</p>
                <p className="text-sm font-medium text-surface-900 dark:text-surface-50">{student.bloodGroup || 'Not specified'}</p>
              </div>
              
              <div className="sm:col-span-2 bg-surface-50/50 dark:bg-surface-800/30 p-4 rounded-xl border border-surface-200/30 dark:border-surface-700/30">
                <div className="flex items-center text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-2">
                  <MapPin className="w-3.5 h-3.5 mr-1.5" /> Address
                </div>
                <p className="text-sm font-medium text-surface-900 dark:text-surface-50">{student.address || 'Not specified'}</p>
                {(student.city || student.region) && (
                  <p className="text-xs text-surface-500 mt-1">{student.city}, {student.region}</p>
                )}
              </div>
              
              <div className="sm:col-span-2 bg-surface-50/50 dark:bg-surface-800/30 p-4 rounded-xl border border-surface-200/30 dark:border-surface-700/30">
                <div className="flex items-center text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-2">
                  <Activity className="w-3.5 h-3.5 mr-1.5" /> Medical Conditions
                </div>
                <p className="text-sm font-medium text-surface-900 dark:text-surface-50">{student.medicalConditions || 'None reported'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
