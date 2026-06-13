import React, { useState, useEffect } from 'react';
import { ClipboardList, TrendingUp, Filter, Download } from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import api from '../../services/api';
import toast from 'react-hot-toast';

const StudentGradesPage: React.FC = () => {
  const [grades, setGrades] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const res = await api.get('/dashboard/stats'); // We can use the same endpoint as it already returns recentGrades
        if (res.data.data.recentGrades) {
          setGrades(res.data.data.recentGrades);
        }
      } catch (error) {
        toast.error('Failed to load grades');
      } finally {
        setIsLoading(false);
      }
    };
    fetchGrades();
  }, []);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">My Grades</h1>
          <p className="text-surface-500 mt-1">Track your academic performance throughout the term</p>
        </div>
        <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />}>Download Report</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Overall Average" value="84.2%" change={2.5} changeLabel="vs last month" icon={<TrendingUp className="w-6 h-6" />} color="success" />
        <StatCard title="Assignments Done" value="12/15" icon={<ClipboardList className="w-6 h-6" />} color="primary" />
        <StatCard title="Current Rank" value="5th" icon={<Filter className="w-6 h-6" />} color="warning" />
      </div>

      <Card>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Assessment</th>
                <th>Subject</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Date</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-8">Loading grades...</td></tr>
              ) : grades.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8">No grades recorded yet.</td></tr>
              ) : grades.map((g, i) => (
                <tr key={i}>
                  <td className="font-medium text-surface-800">{g.subject}</td>
                  <td className="text-surface-600">Academic Term 2</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-1.5 bg-surface-100 rounded-full overflow-hidden flex-1 max-w-[60px]">
                        <div className="h-full bg-primary-500" style={{ width: `${g.score}%` }} />
                      </div>
                      <span className="font-bold text-surface-900">{g.score}%</span>
                    </div>
                  </td>
                  <td>
                    <Badge variant={g.score >= 80 ? 'success' : g.score >= 50 ? 'warning' : 'danger'}>
                      {g.score >= 80 ? 'A' : g.score >= 50 ? 'C' : 'F'}
                    </Badge>
                  </td>
                  <td className="text-sm text-surface-400">{g.date}</td>
                  <td className="text-sm text-surface-500">Keep it up!</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default StudentGradesPage;
