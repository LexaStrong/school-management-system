import React, { useState, useEffect } from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Avatar, Badge } from '../../components/ui/Badge';
// import api from '../../services/api';
import toast from 'react-hot-toast';

const MyChildrenPage: React.FC = () => {
  const [children, setChildren] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        // Mocking for now, in a real app we'd fetch children linked to the parent userId
        setChildren([
          {
            id: '1',
            name: 'John Doe Jr.',
            class: 'Primary 4',
            admissionNumber: 'STU001',
            attendance: '95%',
            gpa: '3.8',
            avatar: ''
          }
        ]);
      } catch (error) {
        toast.error('Failed to load children profiles');
      } finally {
        setIsLoading(false);
      }
    };
    fetchChildren();
  }, []);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">My Children</h1>
          <p className="text-surface-500 mt-1">Manage and track your children's school progress</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : children.map((child) => (
          <Card key={child.id} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
               <Badge variant="primary">Enrolled</Badge>
            </div>
            
            <div className="flex items-center gap-6 mb-8">
              <Avatar name={child.name} size="xl" className="ring-4 ring-primary-50/50" />
              <div>
                <h2 className="text-xl font-bold text-surface-900">{child.name}</h2>
                <div className="flex items-center gap-2 text-surface-500 mt-1">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-sm font-medium">{child.class}</span>
                </div>
                <p className="text-xs text-surface-400 mt-0.5">ID: {child.admissionNumber}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-surface-50 border border-surface-100">
                <p className="text-[10px] font-bold text-surface-400 uppercase tracking-widest mb-1">Attendance</p>
                <p className="text-xl font-bold text-surface-900">{child.attendance}</p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-50 border border-surface-100">
                <p className="text-[10px] font-bold text-surface-400 uppercase tracking-widest mb-1">Average Grade</p>
                <p className="text-xl font-bold text-primary-600">{child.gpa}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" size="sm" className="w-full" leftIcon={<ExternalLink className="w-4 h-4" />}>Academic Record</Button>
              <Button variant="secondary" size="sm" className="w-full" leftIcon={<ExternalLink className="w-4 h-4" />}>Attendance Log</Button>
            </div>
            
            <div className="mt-4">
              <Button variant="primary" size="sm" className="w-full">View Full Profile</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MyChildrenPage;
