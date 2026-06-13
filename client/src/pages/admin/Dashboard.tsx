import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, DollarSign, TrendingUp, Calendar, UserCheck, ClipboardList, Clock } from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useAuthStore } from '../../store/authStore';
import api from '../../services/api';

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data.data);
      } catch (error) {
        console.error('Failed to load dashboard stats');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading || !stats) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-surface-500">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="animate-pulse text-sm">Authenticating and loading your dashboard...</p>
      </div>
    );
  }

  // Layout for Students & Parents
  if (stats.role === 'student' || stats.role === 'parent') {
    const { kpis, recentGrades, attendanceStats, childName } = stats;
    return (
      <div className="space-y-6 page-enter">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display text-surface-900">
              {greeting}, {user?.firstName}!
            </h1>
            <p className="text-surface-500 mt-1">
              {stats.role === 'parent' ? `Viewing progress for ${childName}` : 'Check your progress and upcoming activities.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="My Attendance" value={kpis.myAttendance} icon={<UserCheck className="w-6 h-6" />} color="primary" />
          <StatCard title="Overall Grade" value={kpis.myAverage} icon={<ClipboardList className="w-6 h-6" />} color="success" />
          <StatCard title="Class Rank" value={kpis.myRank} icon={<TrendingUp className="w-6 h-6" />} color="warning" />
          <StatCard title="Pending Fees" value={kpis.pendingFees} icon={<DollarSign className="w-6 h-6" />} color="accent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold font-display text-surface-900 mb-4">Recent Grades</h3>
            <div className="space-y-4">
              {recentGrades.map((g: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-surface-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-primary-600 font-bold shadow-sm">
                      {g.score}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-800">{g.subject}</p>
                      <p className="text-xs text-surface-400">{g.date}</p>
                    </div>
                  </div>
                  <Badge variant={g.score >= 80 ? 'success' : g.score >= 50 ? 'warning' : 'danger'}>
                    {g.score >= 80 ? 'Excellent' : g.score >= 50 ? 'Pass' : 'Failed'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold font-display text-surface-900 mb-4">Attendance Summary</h3>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={attendanceStats} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    <Cell fill="#6366f1" /><Cell fill="#f87171" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary-500" /><span className="text-sm text-surface-600">Present</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-danger-400" /><span className="text-sm text-surface-600">Absent</span></div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Admin / Teacher Dashboard Layout
  const { kpis, attendanceData, feeCollection, enrollmentTrend, upcomingEvents } = stats;
  const isTeacher = stats.role === 'teacher';

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">{greeting}, {user?.firstName} 👋</h1>
          <p className="text-surface-500 mt-1">
            {isTeacher ? "Here's your teaching overview for today." : "Here's what's happening at your school today."}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-surface-500">
          <Calendar className="w-4 h-4" />
          {now.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={isTeacher ? "My Students" : "Total Students"} value={kpis?.totalStudents ?? 0} icon={<GraduationCap className="w-6 h-6" />} color="primary" />
        <StatCard title={isTeacher ? "My Subjects" : "Total Teachers"} value={kpis?.totalTeachers ?? 0} icon={<Users className="w-6 h-6" />} color="success" />
        <StatCard title={isTeacher ? "My Classes" : "Attendance Rate"} value={isTeacher ? (kpis?.activeClasses ?? 0) : (kpis?.attendanceRate ?? '100%')} icon={<UserCheck className="w-6 h-6" />} color="warning" />
        <StatCard title={isTeacher ? "Attendance" : "Fees Collected"} value={isTeacher ? (kpis?.attendanceRate ?? '100%') : `GH₵ ${(kpis?.totalRevenue ?? 0).toLocaleString()}`} icon={<DollarSign className="w-6 h-6" />} color="accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold font-display text-surface-900">Weekly Attendance</h3>
            <Badge variant="success" dot>Live</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip />
              <Bar dataKey="present" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold font-display text-surface-900 mb-6">Fee Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={feeCollection} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value">
                {feeCollection.map((entry: any, i: number) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {feeCollection.map((item: any) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-surface-600">{item.name}</span>
                </div>
                <span className="font-semibold text-surface-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold font-display text-surface-900 mb-6">Enrollment Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={enrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold font-display text-surface-900 mb-4">Latest Announcements</h3>
          <div className="space-y-4">
            {upcomingEvents.map((event: any) => (
              <div key={event.id} className="p-3 rounded-xl hover:bg-surface-50 transition-colors">
                <p className="text-sm font-medium text-surface-800">{event.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-3 h-3 text-surface-400" />
                  <span className="text-xs text-surface-400">{event.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
