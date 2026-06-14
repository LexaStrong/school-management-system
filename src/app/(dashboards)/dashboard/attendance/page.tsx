"use client";

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { CheckCircle, XCircle, Clock, Save, Loader2, Users, Calendar as CalendarIcon, AlertCircle } from 'lucide-react';
import Image from 'next/image';

export default function AttendancePage() {
  const queryClient = useQueryClient();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceData, setAttendanceData] = useState<Record<string, string>>({});
  
  // Fetch classes for the dropdown
  const { data: classesRes } = useQuery({
    queryKey: ['classes'],
    queryFn: async () => {
      const res = await api.get('/classes');
      return res.data;
    }
  });
  
  // Fetch students for the selected class
  const { data: studentsRes, isLoading: isLoadingStudents } = useQuery({
    queryKey: ['students', selectedClass],
    queryFn: async () => {
      if (!selectedClass) return null;
      // In a real app we'd filter students by classId directly: /students?classId=xyz
      const res = await api.get(`/students`); 
      return res.data;
    },
    enabled: !!selectedClass
  });

  const students = studentsRes?.students?.filter((s: any) => s.currentClass?.id === selectedClass) || [];

  const markAttendanceMutation = useMutation({
    mutationFn: async () => {
      const records = students.map((s: any) => ({
        studentId: s.id,
        status: attendanceData[s.id] || 'present', // Default to present if unmarked
        period: 'daily'
      }));
      
      return api.post('/attendance', {
        classId: selectedClass,
        date: selectedDate,
        records
      });
    },
    onSuccess: () => {
      alert("Attendance saved successfully!");
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    }
  });

  const handleStatusChange = (studentId: string, status: string) => {
    setAttendanceData(prev => ({ ...prev, [studentId]: status }));
  };

  const handleMarkAll = (status: string) => {
    const newObj: Record<string, string> = {};
    students.forEach((s: any) => {
      newObj[s.id] = status;
    });
    setAttendanceData(newObj);
  };

  const classes = classesRes?.classes || [];

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Mark Attendance</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Record daily or period-based attendance for your classes.</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Select Class</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all text-surface-900 dark:text-surface-50 appearance-none"
              >
                <option value="">Choose a class...</option>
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
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Date</label>
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all text-surface-900 dark:text-surface-50"
              />
            </div>
          </div>
        </div>
      </div>

      {selectedClass && (
        <div className="glass-panel overflow-hidden animate-slide-up">
          <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex flex-wrap items-center justify-between gap-4 bg-surface-50/50 dark:bg-surface-800/30">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-surface-600 dark:text-surface-400">Quick Actions:</span>
              <button onClick={() => handleMarkAll('present')} className="px-3 py-1.5 text-xs font-medium bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-lg hover:bg-emerald-200 dark:hover:bg-emerald-500/30 transition-colors">Mark All Present</button>
              <button onClick={() => handleMarkAll('absent')} className="px-3 py-1.5 text-xs font-medium bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-500/30 transition-colors">Mark All Absent</button>
            </div>
            
            <button 
              onClick={() => markAttendanceMutation.mutate()}
              disabled={markAttendanceMutation.isPending || students.length === 0}
              className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:hover:-translate-y-0"
            >
              {markAttendanceMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              <span>Save Attendance</span>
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
                    <th className="px-6 py-4 font-medium text-center">Attendance Status</th>
                    <th className="px-6 py-4 font-medium w-1/4">Notes (Optional)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                  {students.map((student: any) => {
                    const status = attendanceData[student.id] || 'present';
                    
                    return (
                      <tr key={student.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors">
                        <td className="px-6 py-4">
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
                        <td className="px-6 py-4 text-sm text-surface-500 dark:text-surface-400">
                          {student.admissionNumber}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center space-x-2">
                            <button 
                              onClick={() => handleStatusChange(student.id, 'present')}
                              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border transition-all ${
                                status === 'present' 
                                  ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400' 
                                  : 'border-surface-200 dark:border-surface-700 text-surface-400 hover:border-emerald-300'
                              }`}
                            >
                              <CheckCircle className="w-4 h-4" /> <span>Present</span>
                            </button>
                            <button 
                              onClick={() => handleStatusChange(student.id, 'absent')}
                              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border transition-all ${
                                status === 'absent' 
                                  ? 'bg-red-50 dark:bg-red-500/10 border-red-500 text-red-600 dark:text-red-400' 
                                  : 'border-surface-200 dark:border-surface-700 text-surface-400 hover:border-red-300'
                              }`}
                            >
                              <XCircle className="w-4 h-4" /> <span>Absent</span>
                            </button>
                            <button 
                              onClick={() => handleStatusChange(student.id, 'late')}
                              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border transition-all ${
                                status === 'late' 
                                  ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400' 
                                  : 'border-surface-200 dark:border-surface-700 text-surface-400 hover:border-amber-300'
                              }`}
                            >
                              <Clock className="w-4 h-4" /> <span>Late</span>
                            </button>
                            <button 
                              onClick={() => handleStatusChange(student.id, 'excused')}
                              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border transition-all ${
                                status === 'excused' 
                                  ? 'bg-purple-50 dark:bg-purple-500/10 border-purple-500 text-purple-600 dark:text-purple-400' 
                                  : 'border-surface-200 dark:border-surface-700 text-surface-400 hover:border-purple-300'
                              }`}
                            >
                              <AlertCircle className="w-4 h-4" /> <span>Excused</span>
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <input 
                            type="text" 
                            placeholder="Add note..."
                            className="w-full px-3 py-1.5 text-sm bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-lg focus:ring-2 focus:ring-primary-500/50 outline-none text-surface-900 dark:text-surface-50"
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
