import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Calendar, Layers } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const FeeStructuresPage: React.FC = () => {
  const [structures, setStructures] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    academicYear: '2025/2026',
    term: 'first',
    classId: '',
    totalAmount: '',
    dueDate: '',
    items: [{ name: '', amount: '' }]
  });

  const fetchStructures = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/finance/fee-structures');
      setStructures(res.data.data);
    } catch (error) {
      toast.error('Failed to load fee structures');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStructures();
    const fetchClasses = async () => {
      try {
        const res = await api.get('/academics/classes');
        setClasses(res.data.data);
      } catch (error) {}
    };
    fetchClasses();
  }, []);

  const handleAddItem = () => {
    setFormData({ ...formData, items: [...formData.items, { name: '', amount: '' }] });
  };

  const handleItemChange = (index: number, field: string, value: string) => {
    const newItems = [...formData.items];
    (newItems[index] as any)[field] = value;
    
    // Recalculate total
    const total = newItems.reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
    setFormData({ ...formData, items: newItems, totalAmount: total.toString() });
  };

  const handleCreate = async () => {
    if (!formData.classId || !formData.totalAmount) return toast.error('Please fill required fields');
    setIsSubmitting(true);
    try {
      await api.post('/finance/fee-structures', formData);
      toast.success('Fee structure created!');
      setShowCreateModal(false);
      fetchStructures();
    } catch (error) {
      toast.error('Failed to create fee structure');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Fee Structures</h1>
          <p className="text-surface-500 mt-1">Define term fees for each class level</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateModal(true)}>New Structure</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {isLoading ? (
          <div className="lg:col-span-2 flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : structures.length === 0 ? (
          <div className="lg:col-span-2 text-center py-12 text-surface-500">No fee structures defined yet.</div>
        ) : structures.map((struct) => (
          <Card key={struct.id} className="relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-surface-900">{struct.class?.name || 'Class Level'}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-surface-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {struct.academicYear}</span>
                  <span className="text-xs text-surface-400 flex items-center gap-1 font-medium capitalize"><Layers className="w-3 h-3" /> {struct.term} Term</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-primary-600">GH₵ {struct.totalAmount.toLocaleString()}</p>
                <p className="text-[10px] text-surface-400 font-medium">TOTAL DUE</p>
              </div>
            </div>
            
            <div className="space-y-2 border-t border-surface-100 pt-4">
              {JSON.parse(struct.items || '[]').map((item: any, i: number) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-surface-600">{item.name}</span>
                  <span className="font-medium text-surface-800">GH₵ {Number(item.amount).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-surface-100">
              <span className="text-[10px] font-semibold text-danger-500 uppercase tracking-wider">
                Due: {new Date(struct.dueDate).toLocaleDateString()}
              </span>
              <div className="flex gap-2">
                <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 transition-colors"><Edit className="w-4 h-4" /></button>
                <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-danger-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Create Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="New Fee Structure" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">Class Level</label>
              <select value={formData.classId} onChange={(e) => setFormData({...formData, classId: e.target.value})} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
                <option value="">Select class</option>
                {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">Term</label>
              <select value={formData.term} onChange={(e) => setFormData({...formData, term: e.target.value})} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
                <option value="first">First Term</option>
                <option value="second">Second Term</option>
                <option value="third">Third Term</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-surface-700">Fee Items</label>
            {formData.items.map((item, index) => (
              <div key={index} className="flex gap-2">
                <input type="text" placeholder="Item name (e.g. Tuition)" value={item.name} onChange={(e) => handleItemChange(index, 'name', e.target.value)} className="flex-1 rounded-xl border border-surface-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" />
                <input type="number" placeholder="Amount" value={item.amount} onChange={(e) => handleItemChange(index, 'amount', e.target.value)} className="w-32 rounded-xl border border-surface-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" />
              </div>
            ))}
            <button type="button" onClick={handleAddItem} className="text-xs font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">+ ADD ITEM</button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <Input label="Total Amount" value={formData.totalAmount} disabled />
            <Input label="Due Date" type="date" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} />
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button variant="ghost" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create Structure'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default FeeStructuresPage;
