import React, { useState, useEffect } from 'react';
import { Save, Download } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { clsx } from 'clsx';
import toast from 'react-hot-toast';
import api from '../../services/api';

const assessments = [
  { id: 'a1', title: 'Class Test 1', type: 'quiz', max: 20, weight: 10 },
  { id: 'a2', title: 'Assignment 1', type: 'homework', max: 10, weight: 5 },
  { id: 'a3', title: 'Class Test 2', type: 'quiz', max: 20, weight: 10 },
  { id: 'a4', title: 'Project Work', type: 'project', max: 20, weight: 5 },
  { id: 'a5', title: 'Mid-Term Exam', type: 'midterm', max: 30, weight: 30 },
  { id: 'a6', title: 'End of Term Exam', type: 'final', max: 100, weight: 40 },
];

const getGradeInfo = (pct: number): { grade: string; variant: 'success' | 'primary' | 'warning' | 'danger' } => {
  if (pct >= 80) return { grade: 'A1', variant: 'success' };
  if (pct >= 70) return { grade: 'B2', variant: 'primary' };
  if (pct >= 60) return { grade: 'B3', variant: 'primary' };
  if (pct >= 50) return { grade: 'C4', variant: 'warning' };
  if (pct >= 40) return { grade: 'D7', variant: 'warning' };
  return { grade: 'F9', variant: 'danger' };
};

type GradeMap = Record<string, Record<string, number | ''>>;

const GradebookPage: React.FC = () => {
  const [classes, setClasses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [grades, setGrades] = useState<GradeMap>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [classesRes, subjectsRes] = await Promise.all([
          api.get('/academics/classes'),
          api.get('/academics/subjects')
        ]);
        setClasses(classesRes.data.data);
        setSubjects(subjectsRes.data.data);
        
        if (classesRes.data.data.length > 0) {
          setSelectedClassId(classesRes.data.data[0].id);
        }
        if (subjectsRes.data.data.length > 0) {
          setSelectedSubjectId(subjectsRes.data.data[0].id);
        }
      } catch (error) {
        toast.error('Failed to load initial data');
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (!selectedClassId || !selectedSubjectId) return;
    const fetchStudents = async () => {
      setIsLoading(true);
      try {
        const res = await api.get('/academics/grades', {
          params: { classId: selectedClassId, subjectId: selectedSubjectId }
        });
        const studentData = res.data.data;
        setStudents(studentData);
        
        // Initialize grades if empty
        const initGrades: GradeMap = {};
        studentData.forEach((s: any) => {
          initGrades[s.id] = {};
          assessments.forEach((a) => {
            initGrades[s.id][a.id] = ''; // Real app would populate from DB
          });
        });
        setGrades(initGrades);
      } catch (error) {
        toast.error('Failed to load students');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStudents();
  }, [selectedClassId, selectedSubjectId]);

  const updateGrade = (studentId: string, assessmentId: string, value: string) => {
    const num = value === '' ? '' : Math.min(Number(value), assessments.find((a) => a.id === assessmentId)!.max);
    setGrades((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], [assessmentId]: num },
    }));
  };

  const saveGrades = async () => {
    setIsSaving(true);
    try {
      const subjectName = subjects.find(s => s.id === selectedSubjectId)?.name || '';
      await api.post('/academics/grades', {
        classId: selectedClassId,
        subjectName,
        grades
      });
      toast.success('Grades saved securely to database!');
    } catch (error) {
      toast.error('Failed to save grades');
    } finally {
      setIsSaving(false);
    }
  };

  const getStudentTotal = (studentId: string): number => {
    let weighted = 0;
    assessments.forEach((a) => {
      const score = grades[studentId]?.[a.id];
      if (typeof score === 'number') {
        weighted += (score / a.max) * a.weight;
      }
    });
    return Math.round(weighted);
  };

  const classAvg = students.length ? Math.round(students.reduce((a, s) => a + getStudentTotal(s.id), 0) / students.length) : 0;
  const highest = students.length ? Math.max(...students.map((s) => getStudentTotal(s.id))) : 0;
  const lowest = students.length ? Math.min(...students.map((s) => getStudentTotal(s.id))) : 0;
  const passRate = students.length ? Math.round(students.filter((s) => getStudentTotal(s.id) >= 50).length / students.length * 100) : 0;

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Gradebook</h1>
          <p className="text-surface-500 mt-1">Enter and manage student grades</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />}>Export</Button>
          <Button size="sm" leftIcon={<Save className="w-4 h-4" />} onClick={saveGrades} disabled={isSaving || isLoading}>Save All</Button>
        </div>
      </div>

      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)} className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={selectedSubjectId} onChange={(e) => setSelectedSubjectId(e.target.value)} className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            <option>Term 2, 2025/26</option>
            <option>Term 1, 2025/26</option>
          </select>
        </div>
      </Card>

      <div className="overflow-x-auto rounded-xl border border-surface-200 bg-white min-h-[300px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-surface-500">
             <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
             Loading students...
          </div>
        ) : students.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-surface-500">
             No students found in this class.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 border-b border-surface-200">
                <th className="px-4 py-3 text-left font-semibold text-surface-600 text-xs uppercase tracking-wider sticky left-0 bg-surface-50 z-10 min-w-[180px]">Student</th>
                {assessments.map((a) => (
                  <th key={a.id} className="px-3 py-3 text-center font-semibold text-surface-600 text-xs uppercase tracking-wider min-w-[90px]">
                    <div>{a.title}</div>
                    <div className="text-[10px] font-normal text-surface-400 mt-0.5">/{a.max} ({a.weight}%)</div>
                  </th>
                ))}
                <th className="px-4 py-3 text-center font-semibold text-surface-600 text-xs uppercase tracking-wider min-w-[80px]">Total %</th>
                <th className="px-4 py-3 text-center font-semibold text-surface-600 text-xs uppercase tracking-wider min-w-[70px]">Grade</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const total = getStudentTotal(student.id);
                const { grade, variant } = getGradeInfo(total);
                return (
                  <tr key={student.id} className="border-b border-surface-100 hover:bg-surface-50/50 transition-colors">
                    <td className="px-4 py-2.5 sticky left-0 bg-white z-10">
                      <div className="font-medium text-surface-800">{student.name}</div>
                      <div className="text-xs text-surface-400">{student.admissionNumber || student.admNo || 'N/A'}</div>
                    </td>
                    {assessments.map((a) => (
                      <td key={a.id} className="px-2 py-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={a.max}
                          value={grades[student.id]?.[a.id] ?? ''}
                          onChange={(e) => updateGrade(student.id, a.id, e.target.value)}
                          className={clsx(
                            'w-16 text-center px-2 py-1.5 rounded-lg border text-sm font-medium transition-all',
                            'focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500',
                            typeof grades[student.id]?.[a.id] === 'number' && grades[student.id][a.id] as number >= a.max * 0.8
                              ? 'border-success-300 bg-success-50 text-success-700'
                              : typeof grades[student.id]?.[a.id] === 'number' && (grades[student.id][a.id] as number) < a.max * 0.4
                              ? 'border-danger-300 bg-danger-50 text-danger-700'
                              : 'border-surface-200 bg-white text-surface-700'
                          )}
                        />
                      </td>
                    ))}
                    <td className="px-4 py-2.5 text-center">
                      <span className="text-lg font-bold text-surface-900">{total}%</span>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <Badge variant={variant}>{grade}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <Card padding="sm">
        <div className="flex items-center justify-between text-sm">
          <span className="text-surface-500">Class Average: <span className="font-bold text-surface-900">{classAvg}%</span></span>
          <span className="text-surface-500">Highest: <span className="font-bold text-success-600">{highest}%</span></span>
          <span className="text-surface-500">Lowest: <span className="font-bold text-danger-600">{lowest}%</span></span>
          <span className="text-surface-500">Pass Rate: <span className="font-bold text-primary-600">{passRate}%</span></span>
        </div>
      </Card>
    </div>
  );
};

export default GradebookPage;
