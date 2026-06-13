import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Download, Upload, Eye, Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar } from '../../components/ui/Badge';

import api from '../../services/api';

const StudentDirectory: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');

  React.useEffect(() => {
    const fetchStudents = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/students');
        setStudents(res.data.data);
      } catch (error) {
        console.error('Failed to fetch students:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const filtered = students.filter((s) => {
    const matchesSearch = `${s.firstName} ${s.lastName} ${s.admissionNumber}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    const matchesClass = classFilter === 'all' || s.class === classFilter;
    return matchesSearch && matchesStatus && matchesClass;
  });

  const classes = [...new Set(students.map((s) => s.class))].filter(Boolean);

  return (
    <div className="space-y-6 page-enter">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Students</h1>
          <p className="text-surface-500 mt-1">Manage student records and profiles</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" leftIcon={<Upload className="w-4 h-4" />}>Import</Button>
          <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />}>Export</Button>
          <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add Student</Button>
        </div>
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input type="text" placeholder="Search by name or admission number..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="transferred">Transferred</option>
            <option value="graduated">Graduated</option>
          </select>
          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            <option value="all">All Classes</option>
            {classes.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </Card>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">Showing <span className="font-semibold text-surface-700">{filtered.length}</span> of {students.length} students</p>
      </div>

      {/* Student table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Admission #</th>
              <th>Class</th>
              <th>Attendance</th>
              <th>GPA</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-surface-500">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                    Loading students...
                  </div>
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-surface-500">No students found.</td>
              </tr>
            ) : filtered.map((student) => (
              <tr key={student.id} className="group">
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={`${student.firstName} ${student.lastName}`} size="sm" />
                    <div>
                      <p className="font-medium text-surface-800">{student.firstName} {student.lastName}</p>
                      <p className="text-xs text-surface-400 capitalize">{student.gender}</p>
                    </div>
                  </div>
                </td>
                <td><span className="font-mono text-xs text-surface-500 bg-surface-100 px-2 py-1 rounded-lg">{student.admissionNumber}</span></td>
                <td className="text-surface-600 font-medium">{student.class}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-surface-200 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${student.attendance >= 90 ? 'bg-success-500' : student.attendance >= 80 ? 'bg-warning-500' : 'bg-danger-500'}`} style={{ width: `${student.attendance}%` }} />
                    </div>
                    <span className="text-sm text-surface-600">{student.attendance}%</span>
                  </div>
                </td>
                <td><span className="font-semibold text-surface-700">{student.gpa.toFixed(1)}</span></td>
                <td>
                  <Badge variant={student.status === 'active' ? 'success' : student.status === 'suspended' ? 'danger' : 'warning'} dot>
                    {student.status}
                  </Badge>
                </td>
                <td>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => navigate(`/students/${student.id}`)}
                      className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-primary-600 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-primary-600 transition-colors"><Edit className="w-4 h-4" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-danger-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-400">Page 1 of 1</p>
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-xl border border-surface-200 text-surface-400 hover:bg-surface-50 disabled:opacity-50" disabled><ChevronLeft className="w-4 h-4" /></button>
          <button className="w-9 h-9 rounded-xl bg-primary-600 text-white text-sm font-medium">1</button>
          <button className="p-2 rounded-xl border border-surface-200 text-surface-400 hover:bg-surface-50 disabled:opacity-50" disabled><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
};

export default StudentDirectory;
