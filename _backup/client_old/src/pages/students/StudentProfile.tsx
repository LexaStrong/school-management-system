import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, BookOpen, DollarSign, ClipboardList, User, AlertCircle, Download } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar } from '../../components/ui/Badge';
import { clsx } from 'clsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../services/api';
import toast from 'react-hot-toast';

const tabs = [
  { id: 'overview', label: 'Overview', icon: <User className="w-4 h-4" /> },
  { id: 'grades', label: 'Grades', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'attendance', label: 'Attendance', icon: <ClipboardList className="w-4 h-4" /> },
  { id: 'fees', label: 'Fees', icon: <DollarSign className="w-4 h-4" /> },
];

import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import toast from 'react-hot-toast';

const tabs = [
  { id: 'overview', label: 'Overview', icon: <User className="w-4 h-4" /> },
  { id: 'grades', label: 'Grades', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'attendance', label: 'Attendance', icon: <ClipboardList className="w-4 h-4" /> },
  { id: 'fees', label: 'Fees', icon: <DollarSign className="w-4 h-4" /> },
];

const StudentProfile: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [student, setStudent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        setIsLoading(true);
        const res = await api.get(`/students/${id}`);
        setStudent(res.data.data);
      } catch (error) {
        toast.error('Failed to load student profile');
        navigate('/students');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStudentData();
  }, [id, navigate]);

  if (isLoading) return <div className="p-12 text-center text-surface-500">Loading student profile...</div>;
  if (!student) return null;

  const s = student;
  const attendanceRate = student.attendanceRate || '100';
  const avgGrade = student.averageGrade || '0.0';

  return (
    <div className="space-y-6 page-enter">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/students')} className="p-2 rounded-xl hover:bg-surface-100 text-surface-500 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold font-display text-surface-900">Student Profile</h1>
        </div>
        <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />}>Export PDF</Button>
        <Button size="sm" leftIcon={<Edit className="w-4 h-4" />}>Edit Student</Button>
      </div>

      {/* Profile card */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-primary-500 via-primary-600 to-accent-600" />
        <div className="relative pt-14 pb-2 px-2">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <Avatar name={`${s.firstName} ${s.lastName}`} size="xl" className="ring-4 ring-white shadow-lg" />
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold font-display text-surface-900">{s.firstName} {s.lastName}</h2>
                <Badge variant={s.status === 'active' ? 'success' : 'danger'} dot>{s.status}</Badge>
              </div>
              <p className="text-sm text-surface-500 mt-0.5">{s.admissionNumber} · {s.class} · {s.gender}</p>
            </div>
            <div className="flex gap-6 pb-1">
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-primary-600">{attendanceRate}%</p>
                <p className="text-xs text-surface-400">Attendance</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-success-600">{avgGrade}</p>
                <p className="text-xs text-surface-400">Avg. Score</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-accent-600">3rd</p>
                <p className="text-xs text-surface-400">Class Rank</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-surface-100 p-1 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
              activeTab === tab.id ? 'bg-white text-primary-700 shadow-sm' : 'text-surface-500 hover:text-surface-700'
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          <Card>
            <h3 className="text-base font-semibold text-surface-900 mb-4">Personal Information</h3>
            <div className="space-y-3">
              {[
                { icon: <Calendar className="w-4 h-4" />, label: 'Date of Birth', value: new Date(s.dateOfBirth).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
                { icon: <User className="w-4 h-4" />, label: 'Gender', value: s.gender },
                { icon: <MapPin className="w-4 h-4" />, label: 'Address', value: `${s.address}, ${s.city}` },
                { icon: <MapPin className="w-4 h-4" />, label: 'Region', value: s.region },
                { icon: <AlertCircle className="w-4 h-4" />, label: 'Blood Group', value: s.bloodGroup },
                { icon: <Calendar className="w-4 h-4" />, label: 'Admitted', value: new Date(s.admissionDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-surface-100 last:border-0">
                  <span className="text-surface-400">{item.icon}</span>
                  <span className="text-sm text-surface-500 w-28">{item.label}</span>
                  <span className="text-sm font-medium text-surface-800">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-base font-semibold text-surface-900 mb-4">Guardian / Parent</h3>
            <div className="rounded-xl bg-surface-50 border border-surface-200 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Avatar name={s.guardian.name} size="md" />
                <div>
                  <p className="font-medium text-surface-800">{s.guardian.name}</p>
                  <p className="text-xs text-surface-400 capitalize">{s.guardian.relationship} · {s.guardian.occupation}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-600">
                <Phone className="w-4 h-4 text-surface-400" /> {s.guardian.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-600">
                <Mail className="w-4 h-4 text-surface-400" /> {s.guardian.email}
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-base font-semibold text-surface-900 mb-4">Emergency Contact</h3>
              <div className="flex items-center gap-2 text-sm text-surface-600">
                <Phone className="w-4 h-4 text-warning-500" /> {s.emergencyContactName} — {s.emergencyContactPhone}
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'grades' && (
        <Card className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-surface-900">Academic Performance — Term 2, 2025/26</h3>
            <Badge variant="primary">GPA: 3.7</Badge>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Subject</th><th>CA (30%)</th><th>Exam (70%)</th><th>Total</th><th>Grade</th><th>Remark</th></tr>
              </thead>
              <tbody>
                {grades.map((g, i) => (
                  <tr key={i}>
                    <td className="font-medium text-surface-800">{g.subject}</td>
                    <td>{g.ca}</td>
                    <td>{g.exam}</td>
                    <td className="font-bold text-surface-900">{g.total}</td>
                    <td>
                      <Badge variant={g.total >= 80 ? 'success' : g.total >= 70 ? 'primary' : g.total >= 60 ? 'warning' : 'danger'}>
                        {g.grade}
                      </Badge>
                    </td>
                    <td className="text-surface-500">{g.remark}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-between p-4 bg-surface-50 rounded-xl border border-surface-200">
            <div className="text-sm"><span className="text-surface-500">Average Score: </span><span className="font-bold text-surface-900">{avgGrade}</span></div>
            <div className="text-sm"><span className="text-surface-500">Class Rank: </span><span className="font-bold text-surface-900">3rd out of 35</span></div>
            <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />}>Download Report Card</Button>
          </div>
        </Card>
      )}

      {activeTab === 'attendance' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-3 gap-4">
            <Card padding="sm" className="text-center">
              <p className="text-3xl font-bold font-display text-success-600">{totalPresent}</p>
              <p className="text-xs text-surface-500 mt-1">Days Present</p>
            </Card>
            <Card padding="sm" className="text-center">
              <p className="text-3xl font-bold font-display text-danger-600">{totalDays - totalPresent}</p>
              <p className="text-xs text-surface-500 mt-1">Days Absent</p>
            </Card>
            <Card padding="sm" className="text-center">
              <p className="text-3xl font-bold font-display text-primary-600">{attendanceRate}%</p>
              <p className="text-xs text-surface-500 mt-1">Attendance Rate</p>
            </Card>
          </div>
          <Card>
            <h3 className="text-base font-semibold text-surface-900 mb-4">Monthly Attendance</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={attendanceMonthly} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Bar dataKey="present" fill="#10b981" radius={[6, 6, 0, 0]} name="Present" />
                <Bar dataKey="absent" fill="#ef4444" radius={[6, 6, 0, 0]} name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {activeTab === 'fees' && (
        <Card className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-surface-900">Fee History</h3>
            <div className="text-sm"><span className="text-surface-500">Total Outstanding: </span><span className="font-bold text-danger-600">GH₵ 1,600</span></div>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Term</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Receipt</th></tr>
              </thead>
              <tbody>
                {feeHistory.map((f) => (
                  <tr key={f.id}>
                    <td className="font-medium text-surface-800">{f.term}</td>
                    <td>GH₵ {f.amount.toLocaleString()}</td>
                    <td className="text-success-600 font-medium">GH₵ {f.paid.toLocaleString()}</td>
                    <td className={f.amount - f.paid > 0 ? 'text-danger-600 font-medium' : 'text-success-600'}>
                      GH₵ {(f.amount - f.paid).toLocaleString()}
                    </td>
                    <td>
                      <Badge variant={f.status === 'paid' ? 'success' : f.status === 'partial' ? 'warning' : 'danger'} dot>
                        {f.status}
                      </Badge>
                    </td>
                    <td>
                      {f.receipt ? (
                        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">{f.receipt}</button>
                      ) : (
                        <span className="text-surface-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default StudentProfile;
