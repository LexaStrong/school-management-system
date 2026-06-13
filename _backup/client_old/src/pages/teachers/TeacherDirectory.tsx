import React, { useState, useEffect } from 'react';
import { Search, Plus, Mail, Phone, BookOpen, Star } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar } from '../../components/ui/Badge';
import api from '../../services/api';
import toast from 'react-hot-toast';

const TeacherDirectory: React.FC = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      setIsLoading(true);
      try {
        const res = await api.get('/teachers', { params: { search } });
        setTeachers(res.data.data);
      } catch (error) {
        toast.error('Failed to load teachers');
      } finally {
        setIsLoading(false);
      }
    };
    fetchTeachers();
  }, [search]);

  const departments = [...new Set(teachers.map((t) => t.department))];
  const filtered = teachers.filter((t) => {
    const matchesDept = deptFilter === 'all' || t.department === deptFilter;
    return matchesDept;
  });

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Teachers</h1>
          <p className="text-surface-500 mt-1">{teachers.length} staff members</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add Teacher</Button>
      </div>

      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input type="text" placeholder="Search by name, email, or subject..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" />
          </div>
          <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            <option value="all">All Departments</option>
            {departments.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </Card>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-64 text-surface-500">
           <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
           Loading teachers...
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-surface-500">
           No teachers found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((teacher, i) => (
            <Card key={teacher.id} hover className={`animate-fade-in delay-[${i * 40}ms]`}>
              <div className="flex items-start gap-4">
                <Avatar name={teacher.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-surface-900 truncate">{teacher.name}</h3>
                    {teacher.status === 'on_leave' && <Badge variant="warning" size="sm">On Leave</Badge>}
                  </div>
                  <p className="text-xs text-surface-400 mt-0.5">{teacher.department}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-warning-500 fill-warning-500" />
                    <span className="text-sm font-medium text-surface-700">{teacher.rating}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-surface-500">
                  <BookOpen className="w-3.5 h-3.5 text-surface-400" />
                  <span>{teacher.subjects.join(', ')}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-surface-500">
                  <Mail className="w-3.5 h-3.5 text-surface-400" />
                  <span className="truncate">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-surface-500">
                  <Phone className="w-3.5 h-3.5 text-surface-400" />
                  <span>{teacher.phone}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1">
                {teacher.classes.map((c: string) => (
                  <span key={c} className="px-2 py-0.5 rounded-lg bg-surface-100 text-xs font-medium text-surface-600">{c}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherDirectory;
