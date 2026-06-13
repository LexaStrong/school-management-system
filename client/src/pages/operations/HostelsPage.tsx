import React, { useState, useEffect } from 'react';
import { Users, Bed, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
// import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const HostelsPage: React.FC = () => {
  const [hostels, setHostels] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const fetchHostels = async () => {
      try {
        const res = await api.get('/operations/hostels');
        setHostels(res.data.data);
      } catch (error) {
        toast.error('Failed to load hostels');
      } finally {
        setIsLoading(false);
      }
    };
    fetchHostels();
  }, []);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Hostel Management</h1>
          <p className="text-surface-500 mt-1">Manage student housing, rooms, and allocations</p>
        </div>
        <Button size="sm">Add New Hostel</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : hostels.length === 0 ? (
          <div className="col-span-full text-center py-12 text-surface-500">No hostels defined yet.</div>
        ) : hostels.map((hostel) => (
          <Card key={hostel.id} className="overflow-hidden border-none shadow-premium bg-white">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 bg-primary-600 p-6 flex flex-col justify-between text-white">
                <div>
                  <Badge variant="neutral" className="bg-white/20 border-none text-white mb-4">{hostel.type.toUpperCase()}</Badge>
                  <h3 className="text-xl font-bold font-display">{hostel.name}</h3>
                  <div className="flex items-center gap-2 text-white/70 text-xs mt-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{hostel.address || 'Main Campus'}</span>
                  </div>
                </div>
                <div className="mt-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{hostel.rooms?.reduce((acc: number, r: any) => acc + (r._count?.students || 0), 0)} Residents</span>
                  </div>
                  <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-white h-full" style={{ width: '65%' }} />
                  </div>
                </div>
              </div>
              
              <div className="md:w-2/3 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-surface-900">Rooms & Capacity</h4>
                  <button className="text-xs font-bold text-primary-600 hover:underline">+ Add Room</button>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {hostel.rooms?.map((room: any) => (
                    <div key={room.id} className="p-3 rounded-xl border border-surface-100 bg-surface-50 hover:bg-surface-100 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-surface-700">{room.roomNumber}</span>
                        <Bed className="w-3.5 h-3.5 text-surface-400" />
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="flex -space-x-1">
                          {[...Array(room.capacity)].map((_, i) => (
                            <div key={i} className={`w-2 h-2 rounded-full border border-white ${i < (room._count?.students || 0) ? 'bg-primary-500' : 'bg-surface-200'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex gap-2">
                  <Button variant="secondary" size="sm" className="w-full">Manage Residents</Button>
                  <Button variant="ghost" size="sm" className="w-full">Edit Details</Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HostelsPage;
