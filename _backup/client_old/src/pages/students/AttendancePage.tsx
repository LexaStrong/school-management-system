import React, { useState, useEffect } from 'react';
import { Check, X, Clock, AlertCircle, Save } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Badge';
import { clsx } from 'clsx';
import toast from 'react-hot-toast';
import api from '../../services/api';
import type { AttendanceStatus } from '../../types';

const statusConfig = {
  present: { icon: <Check className="w-4 h-4" />, color: 'bg-success-500 text-white', label: 'Present' },
  absent: { icon: <X className="w-4 h-4" />, color: 'bg-danger-500 text-white', label: 'Absent' },
  late: { icon: <Clock className="w-4 h-4" />, color: 'bg-warning-500 text-white', label: 'Late' },
  excused: { icon: <AlertCircle className="w-4 h-4" />, color: 'bg-surface-400 text-white', label: 'Excused' },
};

const AttendancePage: React.FC = () => {
  const [classes, setClasses] = useState<any[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get('/academics/classes');
        setClasses(res.data.data);
        if (res.data.data.length > 0) {
          setSelectedClassId(res.data.data[0].id);
        }
      } catch (error) {
        console.error('Failed to load classes');
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!selectedClassId || !selectedDate) return;
    
    const fetchAttendance = async () => {
      setIsLoading(true);
      try {
        const res = await api.get('/students/attendance', { 
          params: { classId: selectedClassId, date: selectedDate } 
        });
        setStudents(res.data.data);
      } catch (error) {
        toast.error('Failed to load attendance');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAttendance();
  }, [selectedClassId, selectedDate]);

  const updateStatus = (id: string, status: AttendanceStatus) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  const markAll = (status: AttendanceStatus) => {
    setStudents((prev) => prev.map((s) => ({ ...s, status })));
  };

  const counts = {
    present: students.filter((s) => s.status === 'present').length,
    absent: students.filter((s) => s.status === 'absent').length,
    late: students.filter((s) => s.status === 'late').length,
    excused: students.filter((s) => s.status === 'excused').length,
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await api.post('/students/attendance', {
        classId: selectedClassId,
        date: selectedDate,
        attendance: students.map(s => ({ studentId: s.id, status: s.status }))
      });
      toast.success('Attendance saved successfully!');
    } catch (error) {
      toast.error('Failed to save attendance');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Attendance</h1>
          <p className="text-surface-500 mt-1">Mark and manage daily attendance</p>
        </div>
        <Button 
          leftIcon={<Save className="w-4 h-4" />} 
          onClick={handleSave} 
          isLoading={isSaving}
          disabled={isLoading}
        >
          Save Attendance
        </Button>
      </div>

      {/* Controls */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <select 
            value={selectedClassId} 
            onChange={(e) => setSelectedClassId(e.target.value)} 
            className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          >
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input 
            type="date" 
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)} 
            className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" 
          />
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-surface-400">Quick:</span>
            <button onClick={() => markAll('present')} className="px-3 py-1.5 rounded-lg bg-success-100 text-success-700 text-xs font-medium hover:bg-success-200 transition-colors">All Present</button>
            <button onClick={() => markAll('absent')} className="px-3 py-1.5 rounded-lg bg-danger-100 text-danger-700 text-xs font-medium hover:bg-danger-200 transition-colors">All Absent</button>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(counts).map(([key, val]) => {
          const cfg = statusConfig[key as AttendanceStatus];
          return (
            <Card key={key} padding="sm" className="text-center">
              <p className="text-2xl font-bold font-display text-surface-900">{val}</p>
              <p className="text-xs text-surface-500 capitalize mt-1">{cfg.label}</p>
            </Card>
          );
        })}
      </div>

      {/* Student list */}
      <Card padding="none" className="min-h-[200px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-48 text-surface-500">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            Loading class list...
          </div>
        ) : students.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-surface-500">
            <p>No students found for this class.</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {students.map((student, i) => (
              <div key={student.id} className="flex items-center gap-4 px-5 py-3 hover:bg-surface-50 transition-colors animate-fade-in" style={{ animationDelay: `${i * 30}ms` }}>
                <span className="text-sm text-surface-400 w-6">{i + 1}</span>
                <Avatar name={student.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-800">{student.name}</p>
                  <p className="text-xs text-surface-400">{student.admNo}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {(['present', 'absent', 'late', 'excused'] as AttendanceStatus[]).map((status) => {
                    const cfg = statusConfig[status];
                    const isActive = student.status === status;
                    return (
                      <button
                        key={status}
                        onClick={() => updateStatus(student.id, status)}
                        title={cfg.label}
                        className={clsx(
                          'w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200',
                          isActive ? cfg.color + ' shadow-md scale-110' : 'bg-surface-100 text-surface-400 hover:bg-surface-200'
                        )}
                      >
                        {cfg.icon}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AttendancePage;
