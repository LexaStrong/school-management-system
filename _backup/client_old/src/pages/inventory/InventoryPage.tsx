import React, { useState, useEffect } from 'react';
import { Plus, Package, AlertTriangle, Search, Filter, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
// import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const InventoryPage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // const [search, setSearch] = useState('');
  // const [showAddModal, setShowAddModal] = useState(false);

  const fetchInventory = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/inventory');
      setItems(res.data.data);
    } catch (error) {
      toast.error('Failed to load inventory');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const lowStockCount = items.filter(item => item.quantity <= item.threshold).length;

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Inventory & Assets</h1>
          <p className="text-surface-500 mt-1">Track school supplies, equipment, and stock levels</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add New Item</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4 bg-primary-50 border-primary-100">
          <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-primary-700 uppercase tracking-widest">Total Items</p>
            <p className="text-2xl font-bold text-primary-900">{items.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 bg-danger-50 border-danger-100">
          <div className="w-12 h-12 rounded-2xl bg-danger-600 flex items-center justify-center text-white">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-danger-700 uppercase tracking-widest">Low Stock</p>
            <p className="text-2xl font-bold text-danger-900">{lowStockCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 bg-success-50 border-success-100">
          <div className="w-12 h-12 rounded-2xl bg-success-600 flex items-center justify-center text-white">
            <ArrowUpRight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-success-700 uppercase tracking-widest">Categories</p>
            <p className="text-2xl font-bold text-success-900">12</p>
          </div>
        </Card>
      </div>

      <Card padding="sm">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" 
            />
          </div>
          <Button variant="secondary" size="sm" leftIcon={<Filter className="w-4 h-4" />}>Filter</Button>
        </div>
      </Card>

      <Card>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={7} className="text-center py-8">Loading inventory...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8">No inventory items found.</td></tr>
              ) : items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-50 flex items-center justify-center text-surface-400">
                        <Package className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-surface-800">{item.name}</span>
                    </div>
                  </td>
                  <td><Badge variant="neutral">{item.category}</Badge></td>
                  <td className="font-bold text-surface-900">{item.quantity} {item.unit || 'units'}</td>
                  <td><span className="text-sm text-surface-500">{item.location || 'Main Store'}</span></td>
                  <td>
                    <Badge variant={item.quantity > item.threshold ? 'success' : 'danger'}>
                      {item.quantity > item.threshold ? 'IN STOCK' : 'LOW STOCK'}
                    </Badge>
                  </td>
                  <td className="text-xs text-surface-400">{new Date(item.lastUpdated).toLocaleDateString()}</td>
                  <td>
                    <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400"><MoreHorizontal className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default InventoryPage;
