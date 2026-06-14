"use client";

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { BookOpen, Users, Plus, Edit, Trash2, Loader2, Search, GraduationCap, X, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function AcademicsPage() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'classes' | 'subjects'>('classes');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const { data: response, isLoading } = useQuery({
    queryKey: ['academics', activeTab],
    queryFn: async () => {
      const endpoint = activeTab === 'classes' ? '/classes' : '/subjects';
      const res = await api.get(endpoint).catch(() => ({ data: { [activeTab]: [] } }));
      return res.data;
    }
  });

  const items = response?.[activeTab] || [];

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const endpoint = activeTab === 'classes' ? '/classes' : '/subjects';
      if (activeTab === 'classes') {
        data.capacity = parseInt(data.capacity);
      } else {
        data.creditHours = parseFloat(data.creditHours);
      }
      return api.post(endpoint, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['academics', activeTab] });
      setSuccessMsg(`${activeTab === 'classes' ? 'Class' : 'Subject'} created successfully!`);
      setTimeout(() => setSuccessMsg(''), 3000);
      setIsModalOpen(false);
      reset();
    }
  });

  const onSubmit = (data: any) => {
    createMutation.mutate(data);
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Academic Management</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Manage classes, subjects, and curriculum assignments.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          <span>{activeTab === 'classes' ? 'Add New Class' : 'Add Subject'}</span>
        </button>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 px-4 py-3 rounded-xl flex items-center shadow-sm animate-slide-up">
          <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
          <span className="font-medium">{successMsg}</span>
        </div>
      )}

      <div className="flex space-x-2 border-b border-surface-200/50 dark:border-surface-700/50 pb-px">
        <button
          onClick={() => setActiveTab('classes')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'classes'
              ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
              : 'border-transparent text-surface-500 hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-300'
          }`}
        >
          Classes & Sections
        </button>
        <button
          onClick={() => setActiveTab('subjects')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'subjects'
              ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
              : 'border-transparent text-surface-500 hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-300'
          }`}
        >
          Subjects
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          </div>
        ) : activeTab === 'classes' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                  <th className="px-6 py-4 font-medium">Class Name</th>
                  <th className="px-6 py-4 font-medium">Academic Year</th>
                  <th className="px-6 py-4 font-medium">Class Teacher</th>
                  <th className="px-6 py-4 font-medium">Students</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                {!items || items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-surface-500 dark:text-surface-400">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-4">
                          <BookOpen className="w-8 h-8 text-surface-400" />
                        </div>
                        <p className="text-base font-medium">No classes defined yet</p>
                        <p className="text-sm mt-1">Click "Add New Class" to create one.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  items.map((cls: any) => (
                    <tr key={cls.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors group cursor-pointer">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-primary-50 dark:bg-primary-500/10 rounded-lg text-primary-600 dark:text-primary-400">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-surface-900 dark:text-surface-50">{cls.name}</p>
                            <p className="text-xs text-surface-500 dark:text-surface-400">Level: {cls.gradeLevel}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-surface-600 dark:text-surface-300 font-medium">
                        {cls.academicYear}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-surface-900 dark:text-surface-50 font-medium">
                          {cls.classTeacher ? `${cls.classTeacher.firstName} ${cls.classTeacher.lastName}` : 'Unassigned'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2 text-surface-600 dark:text-surface-400">
                          <Users className="w-4 h-4" />
                          <span>{cls._count?.students || 0} / {cls.capacity}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-surface-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                  <th className="px-6 py-4 font-medium">Subject Code</th>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Department</th>
                  <th className="px-6 py-4 font-medium">Credit Hours</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                {!items || items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-surface-500 dark:text-surface-400">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-4">
                          <GraduationCap className="w-8 h-8 text-surface-400" />
                        </div>
                        <p className="text-base font-medium">No subjects found</p>
                        <p className="text-sm mt-1">Click "Add Subject" to create one.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  items.map((sub: any) => (
                    <tr key={sub.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors group cursor-pointer">
                      <td className="px-6 py-4 font-mono text-sm text-surface-600 dark:text-surface-300">
                        {sub.code}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-surface-900 dark:text-surface-50">{sub.name}</span>
                      </td>
                      <td className="px-6 py-4 text-surface-600 dark:text-surface-300">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface-100 dark:bg-surface-800 text-surface-800 dark:text-surface-200 border border-surface-200 dark:border-surface-700">
                          {sub.department || 'General'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-surface-600 dark:text-surface-300">
                        {sub.creditHours}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-surface-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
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

      {/* Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-950/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-surface-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-slide-up border border-surface-200/50 dark:border-surface-700/50">
            <div className="px-6 py-4 border-b border-surface-200/50 dark:border-surface-800/50 flex justify-between items-center bg-surface-50/50 dark:bg-surface-800/30">
              <h2 className="text-xl font-bold text-surface-900 dark:text-surface-50">
                {activeTab === 'classes' ? 'Create New Class' : 'Create New Subject'}
              </h2>
              <button 
                onClick={() => { setIsModalOpen(false); reset(); }}
                className="p-2 text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              {activeTab === 'classes' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Class Name *</label>
                    <input 
                      {...register('name', { required: 'Name is required' })}
                      placeholder="e.g. Primary 1 (B1)"
                      className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Grade Level Category *</label>
                    <select 
                      {...register('gradeLevel', { required: 'Grade Level is required' })}
                      className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                    >
                      <option value="">Select category...</option>
                      <option value="Preschool">Preschool</option>
                      <option value="Kindergarten">Kindergarten</option>
                      <option value="Primary">Primary</option>
                      <option value="Junior High School">Junior High School</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Academic Year *</label>
                      <input 
                        {...register('academicYear', { required: 'Required' })}
                        defaultValue="2025/2026"
                        className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Capacity</label>
                      <input 
                        type="number"
                        {...register('capacity')}
                        defaultValue="40"
                        className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Subject Name *</label>
                    <input 
                      {...register('name', { required: 'Name is required' })}
                      placeholder="e.g. Integrated Science"
                      className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Subject Code *</label>
                      <input 
                        {...register('code', { required: 'Code is required' })}
                        placeholder="e.g. SCI101"
                        className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Credit Hours</label>
                      <input 
                        type="number"
                        step="0.5"
                        {...register('creditHours')}
                        defaultValue="1"
                        className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Department</label>
                    <input 
                      {...register('department')}
                      placeholder="e.g. Science Dept."
                      className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
                    />
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-surface-200/50 dark:border-surface-800/50 flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-sm font-medium text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={createMutation.isPending}
                  className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 inline-flex items-center"
                >
                  {createMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Save {activeTab === 'classes' ? 'Class' : 'Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
