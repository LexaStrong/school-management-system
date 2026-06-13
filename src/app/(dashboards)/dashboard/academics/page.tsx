"use client";

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { Loader2, BookOpen, Users, Award, Plus } from 'lucide-react';
import Link from 'next/link';

export default function AcademicsPage() {
  const [activeTab, setActiveTab] = useState<'classes' | 'subjects'>('classes');

  const { data: classes, isLoading: classesLoading } = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const res = await api.get('/academics/classes');
      return res.data;
    }
  });

  const { data: subjects, isLoading: subjectsLoading } = useQuery({
    queryKey: ['subjects'],
    queryFn: async () => {
      const res = await api.get('/academics/subjects');
      return res.data;
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Academics Management</h1>
          <p className="mt-1 text-sm text-gray-500">Manage classes, subjects, and gradebooks.</p>
        </div>
        <div className="flex space-x-3">
          <button className="inline-flex items-center space-x-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
            <Plus className="w-5 h-5" />
            <span>Add Subject</span>
          </button>
          <button className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            <Plus className="w-5 h-5" />
            <span>Create Class</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100 flex items-center justify-between">
          <div>
            <p className="text-indigo-600 text-sm font-medium">Total Classes</p>
            <p className="text-3xl font-bold text-indigo-900 mt-1">{classes?.length || 0}</p>
          </div>
          <div className="bg-indigo-100 p-3 rounded-lg">
            <Users className="w-6 h-6 text-indigo-600" />
          </div>
        </div>
        <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100 flex items-center justify-between">
          <div>
            <p className="text-emerald-600 text-sm font-medium">Total Subjects</p>
            <p className="text-3xl font-bold text-emerald-900 mt-1">{subjects?.length || 0}</p>
          </div>
          <div className="bg-emerald-100 p-3 rounded-lg">
            <BookOpen className="w-6 h-6 text-emerald-600" />
          </div>
        </div>
        <div className="bg-amber-50 rounded-xl p-6 border border-amber-100 flex items-center justify-between">
          <div>
            <p className="text-amber-600 text-sm font-medium">Gradebooks</p>
            <p className="text-3xl font-bold text-amber-900 mt-1">Active</p>
          </div>
          <div className="bg-amber-100 p-3 rounded-lg">
            <Award className="w-6 h-6 text-amber-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          <button 
            className={`px-6 py-4 text-sm font-medium ${activeTab === 'classes' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('classes')}
          >
            Classes
          </button>
          <button 
            className={`px-6 py-4 text-sm font-medium ${activeTab === 'subjects' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('subjects')}
          >
            Subjects
          </button>
        </div>

        <div className="p-0">
          {activeTab === 'classes' && (
            <div>
              {classesLoading ? (
                <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider border-b">
                      <th className="px-6 py-4 font-medium">Class Name</th>
                      <th className="px-6 py-4 font-medium">Grade Level</th>
                      <th className="px-6 py-4 font-medium">Academic Year</th>
                      <th className="px-6 py-4 font-medium">Capacity</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {classes?.length === 0 ? (
                      <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No classes found.</td></tr>
                    ) : (
                      classes?.map((cls: any) => (
                        <tr key={cls.id} className="hover:bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{cls.name} {cls.section ? `(${cls.section})` : ''}</td>
                          <td className="px-6 py-4 text-gray-500">Grade {cls.gradeLevel}</td>
                          <td className="px-6 py-4 text-gray-500">{cls.academicYear}</td>
                          <td className="px-6 py-4 text-gray-500">{cls.capacity} Students</td>
                          <td className="px-6 py-4 text-right">
                            <Link href={`/dashboard/academics/classes/${cls.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Manage</Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'subjects' && (
            <div>
              {subjectsLoading ? (
                <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider border-b">
                      <th className="px-6 py-4 font-medium">Subject Code</th>
                      <th className="px-6 py-4 font-medium">Name</th>
                      <th className="px-6 py-4 font-medium">Department</th>
                      <th className="px-6 py-4 font-medium">Credit Hours</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {subjects?.length === 0 ? (
                      <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No subjects found.</td></tr>
                    ) : (
                      subjects?.map((sub: any) => (
                        <tr key={sub.id} className="hover:bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{sub.code}</td>
                          <td className="px-6 py-4 text-gray-900">{sub.name}</td>
                          <td className="px-6 py-4 text-gray-500">{sub.department || 'General'}</td>
                          <td className="px-6 py-4 text-gray-500">{sub.creditHours}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
