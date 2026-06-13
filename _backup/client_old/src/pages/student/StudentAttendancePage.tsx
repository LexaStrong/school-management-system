import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import api from '../../services/api';
import toast from 'react-hot-toast';

const StudentAttendancePage: React.FC = () => {
  const [attendance, setAttendance] = useState<any[]>([]);
  // const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        await api.get('/dashboard/stats');
        // For student portal, we might need a specific attendance list endpoint
        // But for now let's mock the list since dashboard only gives aggregate
        setAttendance([
          { date: '2026-05-15', status: 'present', period: 'Morning' },
          { date: '2026-05-14', status: 'present', period: 'Morning' },
          { date: '2026-05-13', status: 'absent', period: 'Morning', reason: 'Fever' },
          { date: '2026-05-12', status: 'present', period: 'Morning' },
          { date: '2026-05-11', status: 'present', period: 'Morning' },
        ]);
      } catch (error) {
        toast.error('Failed to load attendance');
      }
    };
    fetchAttendance();
  }, []);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">My Attendance</h1>
          <p className="text-surface-500 mt-1">Daily attendance logs and statistics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Attendance Rate" value="94%" icon={<CheckCircle2 className="w-6 h-6" />} color="success" />
        <StatCard title="Days Present" value="32" icon={<Clock className="w-6 h-6" />} color="primary" />
        <StatCard title="Days Absent" value="2" icon={<XCircle className="w-6 h-6" />} color="danger" />
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-surface-900 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary-500" />
            Attendance History
          </h3>
          <div className="flex gap-2">
            <Badge variant="success">Present</Badge>
            <Badge variant="danger">Absent</Badge>
          </div>
        </div>

        <div className="space-y-3">
          {attendance.map((record, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-surface-100 hover:bg-surface-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${record.status === 'present' ? 'bg-success-50 text-success-600' : 'bg-danger-50 text-danger-600'}`}>
                  {record.status === 'present' ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-medium text-surface-800">{new Date(record.date).toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <p className="text-xs text-surface-400 capitalize">{record.period} Session</p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={record.status === 'present' ? 'success' : 'danger'}>
                  {record.status.toUpperCase()}
                </Badge>
                {record.reason && <p className="text-[10px] text-surface-400 mt-1">Reason: {record.reason}</p>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default StudentAttendancePage;
