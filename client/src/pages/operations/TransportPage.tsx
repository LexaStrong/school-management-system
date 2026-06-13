import React, { useState, useEffect } from 'react';
import { Bus, Phone, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
// import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const TransportPage: React.FC = () => {
  const [routes, setRoutes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const res = await api.get('/operations/transport/routes');
        setRoutes(res.data.data);
      } catch (error) {
        toast.error('Failed to load transport routes');
      } finally {
        setIsLoading(false);
      }
    };
    fetchRoutes();
  }, []);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Transport Management</h1>
          <p className="text-surface-500 mt-1">Manage bus routes, vehicles, and student assignments</p>
        </div>
        <Button size="sm">Add New Route</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : routes.length === 0 ? (
          <div className="col-span-full text-center py-12 text-surface-500">No transport routes defined yet.</div>
        ) : routes.map((route) => (
          <Card key={route.id} className="group hover:border-primary-200 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <Bus className="w-5 h-5" />
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            
            <h3 className="text-lg font-bold text-surface-900">{route.routeName}</h3>
            <p className="text-sm text-surface-500 mt-1">{route.description || 'General school route'}</p>
            
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-surface-400">Fare / Term</span>
                <span className="font-bold text-surface-900">GH₵{route.fare}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-surface-400">Students</span>
                <span className="font-bold text-surface-900">{route._count?.students || 0} enrolled</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-surface-100">
              <p className="text-[10px] font-bold text-surface-400 uppercase tracking-widest mb-2">Vehicles & Drivers</p>
              {route.vehicles?.length > 0 ? route.vehicles.map((v: any) => (
                <div key={v.id} className="flex items-center justify-between p-2 rounded-lg bg-surface-50">
                  <div>
                    <p className="text-xs font-bold text-surface-700">{v.vehicleNumber}</p>
                    <p className="text-[10px] text-surface-400">{v.driverName}</p>
                  </div>
                  <button className="p-1 text-primary-600 hover:bg-primary-50 rounded"><Phone className="w-3.5 h-3.5" /></button>
                </div>
              )) : (
                <p className="text-xs text-surface-400 italic">No vehicles assigned</p>
              )}
            </div>

            <div className="mt-4">
              <Button variant="ghost" size="sm" className="w-full" rightIcon={<ChevronRight className="w-4 h-4" />}>View Details</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TransportPage;
