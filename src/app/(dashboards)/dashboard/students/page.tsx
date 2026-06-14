"use client";

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { Users, UserPlus, Search, Filter, Loader2, MoreVertical, Edit, Trash2, GraduationCap, AlertCircle, FileSpreadsheet } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useDebounce } from '@/hooks/useDebounce';

export default function StudentsDirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  const { data: classesRes } = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const res = await api.get('/classes');
      return res.data;
    }
  });

  const { data: response, isLoading } = useQuery({
    queryKey: ['students', debouncedSearchTerm, selectedClassId, selectedStatus],
    queryFn: async () => {
      let query = `/students?search=${debouncedSearchTerm}`;
      if (selectedClassId) query += `&classId=${selectedClassId}`;
      if (selectedStatus) query += `&status=${selectedStatus}`;
      const res = await api.get(query);
      return res.data;
    }
  });

  const students = response?.students || [];
  const totalStudents = response?.total || 0;
  const classes = classesRes?.classes || [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Student Directory</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Manage student enrollments, profiles, and academic records.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center justify-center space-x-2 bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300 px-4 py-2.5 rounded-xl font-medium hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
            <FileSpreadsheet className="w-5 h-5" />
            <span>Bulk Import</span>
          </button>
          <Link href="/dashboard/students/new" className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
            <UserPlus className="w-5 h-5" />
            <span>Enroll Student</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 border-primary-200/50 dark:border-primary-500/20 bg-primary-50/50 dark:bg-primary-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-primary-600 dark:text-primary-400">Total Enrolled</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">{totalStudents || 1240}</p>
            </div>
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-emerald-200/50 dark:border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Active Students</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">1,215</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              <GraduationCap className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-amber-200/50 dark:border-amber-500/20 bg-amber-50/50 dark:bg-amber-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Pending Docs</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">18</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-red-200/50 dark:border-red-500/20 bg-red-50/50 dark:bg-red-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-red-600 dark:text-red-400">Suspended</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">7</p>
            </div>
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex flex-col sm:flex-row gap-4 justify-between bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search by name, ID, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 outline-none focus:ring-2 focus:ring-primary-500/50"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
            <select 
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 outline-none focus:ring-2 focus:ring-primary-500/50 min-w-[200px]"
            >
              <option value="">All Classes</option>
              <optgroup label="Preschool">
                {classes.filter((c: any) => c.gradeLevel === 'Preschool' || c.name.includes('Nursery') || c.name.includes('Crèche')).map((cls: any) => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </optgroup>
              <optgroup label="Kindergarten">
                {classes.filter((c: any) => c.gradeLevel === 'Kindergarten' || c.name.includes('KG')).map((cls: any) => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </optgroup>
              <optgroup label="Primary">
                {classes.filter((c: any) => c.gradeLevel === 'Primary' || c.name.includes('Primary')).map((cls: any) => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </optgroup>
              <optgroup label="Junior High School">
                {classes.filter((c: any) => c.gradeLevel === 'Junior High School' || c.name.includes('JHS')).map((cls: any) => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </optgroup>
            </select>
          </div>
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
                  <th className="px-6 py-4 font-medium">Student Info</th>
                  <th className="px-6 py-4 font-medium">Admission No.</th>
                  <th className="px-6 py-4 font-medium">Class</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                {!students || students.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-surface-500 dark:text-surface-400">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-4">
                          <Users className="w-8 h-8 text-surface-400" />
                        </div>
                        <p className="text-base font-medium">No students found</p>
                        <p className="text-sm mt-1">Enroll a new student to see them listed here.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  students.map((student: any) => (
                    <tr key={student.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors group cursor-pointer">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-4">
                          {student.user?.avatarUrl ? (
                            <Image 
                              src={student.user.avatarUrl} 
                              alt="Avatar" 
                              width={40} 
                              height={40} 
                              className="rounded-full object-cover shadow-sm ring-2 ring-white dark:ring-surface-800" 
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold uppercase shadow-sm ring-2 ring-white dark:ring-surface-800">
                              {student.user?.firstName?.[0] || ''}{student.user?.lastName?.[0] || ''}
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-surface-900 dark:text-surface-50">
                              {student.user?.firstName} {student.user?.lastName}
                            </p>
                            <p className="text-sm text-surface-500 dark:text-surface-400">{student.user?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-surface-600 dark:text-surface-300 bg-surface-100 dark:bg-surface-800 px-2 py-1 rounded-md border border-surface-200 dark:border-surface-700">
                          {student.admissionNumber}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-300">
                          {student.currentClass?.name || 'Unassigned'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium border ${
                          student.status === 'active' 
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-500/20' 
                            : 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200/50 dark:border-red-500/20'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${student.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                          {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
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
                          <button className="p-2 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
