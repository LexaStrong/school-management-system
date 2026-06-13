import React, { useState, useEffect } from 'react';
import { Plus, Pin, Megaphone, Clock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar, Modal } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { clsx } from 'clsx';
import toast from 'react-hot-toast';
import api from '../../services/api';

const roleColors: Record<string, string> = {
  student: 'bg-primary-100 text-primary-700',
  teacher: 'bg-success-100 text-success-700',
  parent: 'bg-warning-100 text-warning-700',
  admin: 'bg-accent-100 text-accent-700',
};

const AnnouncementsPage: React.FC = () => {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newAnn, setNewAnn] = useState({
    title: '',
    content: '',
    targetRoles: ['student', 'teacher', 'parent'],
    isPinned: false
  });

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get('/communication/announcements');
      setAnnouncements(res.data.data);
    } catch (error) {
      toast.error('Failed to load announcements');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleCreate = async () => {
    if (!newAnn.title || !newAnn.content) return toast.error('Please fill all fields');
    setIsSubmitting(true);
    try {
      await api.post('/communication/announcements', {
        ...newAnn,
        targetRoles: newAnn.targetRoles.join(',')
      });
      toast.success('Announcement published!');
      setShowCreateModal(false);
      fetchAnnouncements();
      setNewAnn({ title: '', content: '', targetRoles: ['student', 'teacher', 'parent'], isPinned: false });
    } catch (error) {
      toast.error('Failed to publish announcement');
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Announcements</h1>
          <p className="text-surface-500 mt-1">Broadcast messages to students, teachers, and parents</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateModal(true)}>New Announcement</Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Pinned */}
          {announcements.filter((a) => a.isPinned).length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Pin className="w-3.5 h-3.5" /> Pinned
              </h2>
              <div className="space-y-3">
                {announcements.filter((a) => a.isPinned).map((ann) => (
                  <Card key={ann.id} className="border-l-4 border-l-primary-500">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-surface-900">{ann.title}</h3>
                          <Pin className="w-3.5 h-3.5 text-primary-500" />
                        </div>
                        <p className="text-sm text-surface-600 leading-relaxed">{ann.content}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex items-center gap-2">
                            <Avatar name={ann.author} size="xs" />
                            <span className="text-xs font-medium text-surface-700">{ann.author}</span>
                            <Badge variant="neutral" size="sm">{ann.role}</Badge>
                          </div>
                          <span className="text-xs text-surface-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {timeAgo(ann.date)}</span>
                          <div className="flex items-center gap-1">
                            {ann.targetRoles.split(',').map((r: string) => (
                              <span key={r} className={clsx('px-1.5 py-0.5 rounded text-[10px] font-medium capitalize', roleColors[r])}>{r}s</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Recent */}
          <div>
            <h2 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3">Recent</h2>
            <div className="space-y-3">
              {announcements.filter((a) => !a.isPinned).map((ann, i) => (
                <Card key={ann.id} hover className={`animate-fade-in delay-[${i * 50}ms]`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-surface-900 mb-1">{ann.title}</h3>
                      <p className="text-sm text-surface-600 leading-relaxed line-clamp-2">{ann.content}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Avatar name={ann.author} size="xs" />
                          <span className="text-xs font-medium text-surface-700">{ann.author}</span>
                        </div>
                        <span className="text-xs text-surface-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {timeAgo(ann.date)}</span>
                        <div className="flex items-center gap-1">
                          {ann.targetRoles.split(',').map((r: string) => (
                            <span key={r} className={clsx('px-1.5 py-0.5 rounded text-[10px] font-medium capitalize', roleColors[r])}>{r}s</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Create Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="New Announcement" size="lg">
        <div className="space-y-4">
          <Input label="Title" placeholder="Announcement title" value={newAnn.title} onChange={(e) => setNewAnn({...newAnn, title: e.target.value})} />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Message</label>
            <textarea placeholder="Write your announcement..." rows={5} value={newAnn.content} onChange={(e) => setNewAnn({...newAnn, content: e.target.value})} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 resize-none" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Send to</label>
            <div className="flex items-center gap-2">
              {['student', 'teacher', 'parent'].map((role) => (
                <label key={role} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-surface-200 cursor-pointer hover:bg-surface-50 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={newAnn.targetRoles.includes(role)} 
                    onChange={(e) => {
                      if (e.target.checked) setNewAnn({...newAnn, targetRoles: [...newAnn.targetRoles, role]});
                      else setNewAnn({...newAnn, targetRoles: newAnn.targetRoles.filter(r => r !== role)});
                    }}
                    className="w-4 h-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500" 
                  />
                  <span className="text-sm text-surface-700 capitalize">{role}s</span>
                </label>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={newAnn.isPinned} onChange={(e) => setNewAnn({...newAnn, isPinned: e.target.checked})} className="w-4 h-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500" />
            <span className="text-sm text-surface-700">Pin this announcement</span>
          </label>
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="ghost" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button isLoading={isSubmitting} leftIcon={<Megaphone className="w-4 h-4" />} onClick={handleCreate}>Publish</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AnnouncementsPage;
