import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AnalyticsPage: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/dashboard/stats');
      setStats(data.data);
    } catch (err) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading analytics...</div>;
  }

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-surface-900">Analytics & Reports</h1>
        <p className="text-sm text-surface-500">Comprehensive overview of school performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6 border-l-4 border-l-primary-500">
          <h3 className="text-sm font-medium text-surface-500">Total Students</h3>
          <p className="text-3xl font-bold text-surface-900 mt-2">{stats?.kpis?.totalStudents || 0}</p>
        </div>
        <div className="card p-6 border-l-4 border-l-success-500">
          <h3 className="text-sm font-medium text-surface-500">Total Revenue</h3>
          <p className="text-3xl font-bold text-surface-900 mt-2">GH₵ {stats?.kpis?.totalRevenue?.toFixed(2) || '0.00'}</p>
        </div>
        <div className="card p-6 border-l-4 border-l-warning-500">
          <h3 className="text-sm font-medium text-surface-500">Active Classes</h3>
          <p className="text-3xl font-bold text-surface-900 mt-2">{stats?.kpis?.activeClasses || 0}</p>
        </div>
        <div className="card p-6 border-l-4 border-l-accent-500">
          <h3 className="text-sm font-medium text-surface-500">Overall Attendance</h3>
          <p className="text-3xl font-bold text-surface-900 mt-2">{stats?.kpis?.attendanceRate || '0%'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-bold mb-6">Enrollment Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats?.enrollmentTrend || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <RechartsTooltip />
                <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold mb-6">Fee Collection Status</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.feeCollection || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {(stats?.feeCollection || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
