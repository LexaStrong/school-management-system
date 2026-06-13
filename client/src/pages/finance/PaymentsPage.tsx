import React, { useState, useEffect } from 'react';
import { Search, Plus, Download, Receipt, DollarSign, TrendingUp, AlertCircle, Smartphone } from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar, Modal } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { clsx } from 'clsx';
import toast from 'react-hot-toast';
import api from '../../services/api';

const PaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [studentsList, setStudentsList] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [payMethod, setPayMethod] = useState('cash');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formStudent, setFormStudent] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formNotes, setFormNotes] = useState('');

  const fetchPayments = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/finance/payments', { params: { search } });
      setPayments(res.data.data);
    } catch (error) {
      toast.error('Failed to load payments');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
    
    // Also fetch students for the dropdown
    const fetchStudents = async () => {
      try {
        const res = await api.get('/students');
        setStudentsList(res.data.data);
      } catch (error) {}
    };
    fetchStudents();
  }, [search]);

  const handleRecordPayment = async () => {
    if (!formStudent || !formAmount) {
      toast.error('Student and Amount are required');
      return;
    }
    setIsSubmitting(true);
    try {
      await api.post('/finance/payments', {
        studentId: formStudent, // Actually expects admission number or id depending on the backend (we wrote backend to expect admissionNumber)
        amount: formAmount,
        method: payMethod,
        notes: formNotes,
      });
      toast.success('Payment recorded! Receipt generated.');
      setShowRecordModal(false);
      setFormStudent('');
      setFormAmount('');
      setFormNotes('');
      fetchPayments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to record payment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalCollected = payments.reduce((acc, p) => acc + (p.status === 'completed' ? p.amount : 0), 0);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Payments</h1>
          <p className="text-surface-500 mt-1">Track and manage fee payments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />}>Export</Button>
          <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowRecordModal(true)}>Record Payment</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Collected" value={`GH₵ ${totalCollected.toLocaleString()}`} change={12.5} changeLabel="this term" icon={<DollarSign className="w-6 h-6" />} color="success" />
        <StatCard title="Outstanding" value="GH₵ 34,200" icon={<AlertCircle className="w-6 h-6" />} color="danger" />
        <StatCard title="MoMo Payments" value="68%" icon={<Smartphone className="w-6 h-6" />} color="warning" />
        <StatCard title="Collection Rate" value="78.5%" change={3.2} changeLabel="vs last term" icon={<TrendingUp className="w-6 h-6" />} color="primary" />
      </div>

      {/* Search */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input type="text" placeholder="Search by student, receipt number..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" />
          </div>
          <select className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            <option>All Methods</option><option>Cash</option><option>MoMo</option><option>Bank Transfer</option>
          </select>
          <select className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
            <option>All Status</option><option>Completed</option><option>Pending</option><option>Failed</option>
          </select>
        </div>
      </Card>

      {/* Payments table */}
      <div className="table-container min-h-[300px]">
        <table>
          <thead>
            <tr><th>Student</th><th>Amount</th><th>Method</th><th>Reference</th><th>Receipt</th><th>Status</th><th>Date</th><th>Action</th></tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-surface-500">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                    Loading payments...
                  </div>
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-surface-500">No payments found.</td>
              </tr>
            ) : payments.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={p.studentName} size="sm" />
                    <div>
                      <p className="font-medium text-surface-800">{p.studentName}</p>
                      <p className="text-xs text-surface-400">{p.class} ({p.admissionNumber})</p>
                    </div>
                  </div>
                </td>
                <td className="font-semibold text-surface-900">GH₵ {p.amount.toLocaleString()}</td>
                <td>
                  <div className="flex items-center gap-1.5">
                    {p.method === 'momo' && <span className={clsx('w-2 h-2 rounded-full bg-warning-500')} />}
                    <span className="text-surface-600 capitalize">{p.method}</span>
                  </div>
                </td>
                <td><span className="font-mono text-xs text-surface-500">{p.ref || '—'}</span></td>
                <td><span className="font-mono text-xs text-primary-600 font-medium">{p.receipt}</span></td>
                <td><Badge variant={p.status === 'completed' ? 'success' : 'warning'} dot>{p.status}</Badge></td>
                <td className="text-sm text-surface-500">{new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
                <td>
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-primary-600 transition-colors">
                    <Receipt className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Record Payment Modal */}
      <Modal isOpen={showRecordModal} onClose={() => setShowRecordModal(false)} title="Record Payment" size="md">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Student</label>
            <select value={formStudent} onChange={(e) => setFormStudent(e.target.value)} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
              <option value="">Select student</option>
              {studentsList.map((s) => <option key={s.id} value={s.admissionNumber}>{s.firstName} {s.lastName} ({s.class})</option>)}
            </select>
          </div>
          <Input label="Amount (GH₵)" type="number" placeholder="0.00" value={formAmount} onChange={(e) => setFormAmount(e.target.value)} leftIcon={<DollarSign className="w-4 h-4" />} />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'cash', label: 'Cash', icon: '💵' },
                { id: 'momo', label: 'Mobile Money', icon: '📱' },
                { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
              ].map((m) => (
                <button key={m.id} type="button" onClick={() => setPayMethod(m.id)}
                  className={clsx('px-3 py-3 rounded-xl border text-sm font-medium transition-all text-center',
                    payMethod === m.id ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-sm' : 'border-surface-200 text-surface-600 hover:border-surface-300'
                  )}>
                  <span className="text-lg">{m.icon}</span>
                  <p className="mt-1">{m.label}</p>
                </button>
              ))}
            </div>
          </div>
          <Input label="Paid By" placeholder="Name of person paying" />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Notes</label>
            <textarea value={formNotes} onChange={(e) => setFormNotes(e.target.value)} placeholder="Optional notes..." rows={2} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 resize-none" />
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="ghost" onClick={() => setShowRecordModal(false)}>Cancel</Button>
            <Button onClick={handleRecordPayment} disabled={isSubmitting}>{isSubmitting ? 'Recording...' : 'Record Payment'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PaymentsPage;
