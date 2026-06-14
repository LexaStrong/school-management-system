"use client";

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { BookOpen, Users, Save, Loader2, FileSignature, Plus, Calendar, Search } from 'lucide-react';
import Image from 'next/image';

export default function GradebookPage() {
  const queryClient = useQueryClient();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedAssessment, setSelectedAssessment] = useState('');
  
  // Local state to track input grades before saving
  const [grades, setGrades] = useState<Record<string, { score: number | string, remarks: string }>>({});

  // Fetch Classes
  const { data: classesRes } = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const res = await api.get('/classes');
      return res.data;
    }
  });

  // Fetch Subjects
  const { data: subjectsRes } = useQuery({
    queryKey: ['subjects'],
    queryFn: async () => {
      const res = await api.get('/subjects');
      return res.data;
    }
  });

  // Fetch Students for selected class
  const { data: studentsRes, isLoading: isLoadingStudents } = useQuery({
    queryKey: ['students', selectedClass],
    queryFn: async () => {
      if (!selectedClass) return null;
      const res = await api.get(`/students`);
      return res.data;
    },
    enabled: !!selectedClass
  });

  const classesList = classesRes?.classes || [];
  const subjectsList = subjectsRes?.subjects || [];
  const students = studentsRes?.students?.filter((s: any) => s.currentClass?.id === selectedClass) || [];

  // Mock Assessments (In a real app, this would be fetched based on classSubjectId)
  const assessments = [
    { id: '1', title: 'Midterm Examination', type: 'Exam', maxScore: 100 },
    { id: '2', title: 'Homework 1', type: 'Assignment', maxScore: 20 },
    { id: '3', title: 'Project Draft', type: 'Project', maxScore: 50 },
  ];

  const saveGradesMutation = useMutation({
    mutationFn: async () => {
      // Simulate saving grades to API
      return new Promise(resolve => setTimeout(resolve, 1000));
    },
    onSuccess: () => {
      alert("Grades saved successfully!");
      queryClient.invalidateQueries({ queryKey: ['grades'] });
    }
  });

  const handleGradeChange = (studentId: string, field: 'score' | 'remarks', value: string) => {
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value
      }
    }));
  };

  const getAssessmentMaxScore = () => {
    const asm = assessments.find(a => a.id === selectedAssessment);
    return asm?.maxScore || 100;
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Gradebook</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Record and manage student academic performance.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center justify-center space-x-2 bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300 px-4 py-2.5 rounded-xl font-medium hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors shadow-sm border border-surface-200 dark:border-surface-700">
            <Plus className="w-5 h-5" />
            <span>New Assessment</span>
          </button>
        </div>
      </div>

      <div className="glass-panel p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Class / Section</label>
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none transition-all text-surface-900 dark:text-surface-50"
            >
              <option value="">Select a class...</option>
              {classesList.map((cls: any) => (
                <option key={cls.id} value={cls.id}>{cls.name} ({cls.gradeLevel})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Subject</label>
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none transition-all text-surface-900 dark:text-surface-50"
            >
              <option value="">Select a subject...</option>
              {subjectsList.map((sub: any) => (
                <option key={sub.id} value={sub.id}>{sub.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Assessment</label>
            <select 
              value={selectedAssessment}
              onChange={(e) => setSelectedAssessment(e.target.value)}
              disabled={!selectedSubject}
              className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 outline-none transition-all text-surface-900 dark:text-surface-50 disabled:opacity-50"
            >
              <option value="">Select an assessment...</option>
              {assessments.map((a) => (
                <option key={a.id} value={a.id}>{a.title} ({a.type})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {selectedClass && selectedSubject && selectedAssessment && (
        <div className="glass-panel overflow-hidden animate-slide-up">
          <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex flex-wrap items-center justify-between gap-4 bg-surface-50/50 dark:bg-surface-800/30">
            <div className="flex items-center space-x-4">
              <div className="relative max-w-sm w-full hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input 
                  type="text" 
                  placeholder="Search student..."
                  className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-lg outline-none"
                />
              </div>
              <div className="text-sm font-medium px-3 py-1 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-lg border border-primary-200/50 dark:border-primary-500/20">
                Max Score: {getAssessmentMaxScore()}
              </div>
            </div>
            
            <button 
              onClick={() => saveGradesMutation.mutate()}
              disabled={saveGradesMutation.isPending || students.length === 0}
              className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:hover:-translate-y-0"
            >
              {saveGradesMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              <span>Save Grades</span>
            </button>
          </div>

          {isLoadingStudents ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : students.length === 0 ? (
            <div className="p-12 text-center text-surface-500">
              <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-surface-400" />
              </div>
              <p className="font-medium text-surface-900 dark:text-surface-50">No students found</p>
              <p className="text-sm mt-1">There are no students enrolled in this class yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                    <th className="px-6 py-4 font-medium">Student Name</th>
                    <th className="px-6 py-4 font-medium">Admission No.</th>
                    <th className="px-6 py-4 font-medium w-40">Score</th>
                    <th className="px-6 py-4 font-medium">Remarks / Feedback</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                  {students.map((student: any) => {
                    const gradeRecord = grades[student.id] || { score: '', remarks: '' };
                    const maxScore = getAssessmentMaxScore();
                    const scoreNum = parseFloat(gradeRecord.score as string);
                    
                    let scoreColor = 'text-surface-900 dark:text-surface-50';
                    if (!isNaN(scoreNum)) {
                      const percentage = (scoreNum / maxScore) * 100;
                      if (percentage < 40) scoreColor = 'text-red-600 dark:text-red-400';
                      else if (percentage >= 80) scoreColor = 'text-emerald-600 dark:text-emerald-400 font-bold';
                    }

                    return (
                      <tr key={student.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors">
                        <td className="px-6 py-3">
                          <div className="flex items-center space-x-3">
                            {student.user?.avatarUrl ? (
                              <Image src={student.user.avatarUrl} alt="" width={32} height={32} className="rounded-full object-cover" />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-surface-200 dark:bg-surface-700 flex items-center justify-center text-xs font-bold text-surface-600 dark:text-surface-300">
                                {student.user?.firstName?.[0] || ''}{student.user?.lastName?.[0] || ''}
                              </div>
                            )}
                            <span className="font-medium text-surface-900 dark:text-surface-50">
                              {student.user?.firstName} {student.user?.lastName}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-sm text-surface-500 dark:text-surface-400">
                          {student.admissionNumber}
                        </td>
                        <td className="px-6 py-3 relative">
                          <input 
                            type="number" 
                            min="0"
                            max={maxScore}
                            value={gradeRecord.score}
                            onChange={(e) => handleGradeChange(student.id, 'score', e.target.value)}
                            placeholder="-"
                            className={`w-24 px-3 py-2 text-center text-sm font-medium bg-white dark:bg-surface-900 border border-surface-300 dark:border-surface-600 rounded-lg focus:ring-2 focus:ring-primary-500/50 outline-none shadow-inner ${scoreColor}`}
                          />
                        </td>
                        <td className="px-6 py-3">
                          <input 
                            type="text" 
                            value={gradeRecord.remarks}
                            onChange={(e) => handleGradeChange(student.id, 'remarks', e.target.value)}
                            placeholder="Add remarks..."
                            className="w-full px-3 py-2 text-sm bg-transparent border-b border-transparent hover:border-surface-300 dark:hover:border-surface-600 focus:border-primary-500 focus:bg-white dark:focus:bg-surface-900 rounded-none transition-all outline-none"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
