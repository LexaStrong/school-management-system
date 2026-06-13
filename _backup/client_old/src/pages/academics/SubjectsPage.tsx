import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, BookOpen, Users } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import toast from 'react-hot-toast';
import api from '../../services/api';

const deptColors: Record<string, string> = {
  Kindergarten: 'danger',
  'Lower Primary': 'warning',
  'Upper Primary': 'success',
  JHS: 'primary',
};

const SubjectsPage: React.FC = () => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await api.get('/academics/subjects');
        setSubjects(res.data.data || []);
      } catch (error) {
        toast.error('Failed to load subjects');
      } finally {
        setIsLoading(false);
      }
    };
    fetchSubjects();
  }, []);

  const filtered = subjects.filter((s) =>
    `${s.name || ''} ${s.code || ''} ${s.department || ''}`.toLowerCase().includes(search.toLowerCase())
  );

  const departments = [...new Set(subjects.map((s) => s.department).filter(Boolean))];

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Subjects</h1>
          <p className="text-surface-500 mt-1">Manage curriculum subjects and assignments</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add Subject</Button>
      </div>

      {/* Department overview cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {departments.map((dept) => {
          const count = subjects.filter((s: any) => s.department === dept).length;
          return (
            <Card key={dept} padding="sm" hover className="text-center">
              <div className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center bg-primary-100">
                <BookOpen className="w-5 h-5 text-primary-600" />
              </div>
              <p className="text-sm font-medium text-surface-800">{dept}</p>
              <p className="text-xs text-surface-400">{count} subject{count !== 1 ? 's' : ''}</p>
            </Card>
          );
        })}
      </div>

      {/* Search */}
      <Card padding="sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text" placeholder="Search subjects by name, code, or department..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
          />
        </div>
      </Card>

      {/* Subject list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading ? (
           <div className="col-span-1 md:col-span-2 text-center p-8 text-surface-500">Loading subjects...</div>
        ) : filtered.length === 0 ? (
           <div className="col-span-1 md:col-span-2 text-center p-8 text-surface-500">No subjects found.</div>
        ) : filtered.map((subject, i) => {
          const numClasses = subject.classSubjects ? subject.classSubjects.length : (subject.classes || 0);
          const firstTeacher = subject.classSubjects?.[0]?.teacher
            ? `${subject.classSubjects[0].teacher.firstName || ''} ${subject.classSubjects[0].teacher.lastName || ''}`
            : (subject.teachers?.[0] || 'Unassigned');

          return (
            <Card key={subject.id} hover className="animate-fade-in">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-100 shrink-0">
                    <span className="text-sm font-bold text-primary-600">{subject.code}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-surface-900">{subject.name}</h3>
                    <p className="text-xs text-surface-400 mt-0.5">{subject.department || 'General'} · {subject.creditHours || 1} credit hrs</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-xs text-surface-500">
                        <Users className="w-3 h-3" /> {numClasses} classes
                      </span>
                      <span className="text-xs text-surface-500">
                        Teacher: <span className="font-medium text-surface-700">{firstTeacher}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-primary-600 transition-colors"><Edit className="w-4 h-4" /></button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-danger-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SubjectsPage;
