import React, { useState, useEffect } from 'react';
import { Search, Shield, Mail, Phone, Edit, Trash2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar, Modal } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/users', { params: { search, role: roleFilter } });
      setUsers(res.data.data);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    setIsUpdating(true);
    try {
      await api.patch(`/users/${selectedUser.id}`, selectedUser);
      toast.success('User updated successfully');
      setShowEditModal(false);
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">User Management</h1>
          <p className="text-surface-500 mt-1">Manage system access and roles</p>
        </div>
      </div>

      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" 
            />
          </div>
          <select 
            value={roleFilter} 
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
            <option value="parent">Parent</option>
            <option value="accountant">Accountant</option>
          </select>
        </div>
      </Card>

      <div className="table-container min-h-[400px]">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Created</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={6} className="text-center py-12 text-surface-400">Loading users...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-12 text-surface-400">No users found.</td></tr>
            ) : users.map((u) => (
              <tr key={u.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={`${u.firstName} ${u.lastName}`} size="sm" />
                    <span className="font-medium text-surface-800">{u.firstName} {u.lastName}</span>
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-primary-500" />
                    <span className="text-sm text-surface-600 capitalize">{u.role}</span>
                  </div>
                </td>
                <td>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-surface-500"><Mail className="w-3 h-3" /> {u.email}</div>
                    {u.phone && <div className="flex items-center gap-1.5 text-xs text-surface-500"><Phone className="w-3 h-3" /> {u.phone}</div>}
                  </div>
                </td>
                <td>
                  <Badge variant={u.isActive ? 'success' : 'neutral'} dot>
                    {u.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </td>
                <td className="text-xs text-surface-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => { setSelectedUser(u); setShowEditModal(true); }}
                      className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-primary-600 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-danger-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit User Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit User" size="md">
        {selectedUser && (
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" value={selectedUser.firstName} onChange={(e) => setSelectedUser({...selectedUser, firstName: e.target.value})} />
              <Input label="Last Name" value={selectedUser.lastName} onChange={(e) => setSelectedUser({...selectedUser, lastName: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">Role</label>
              <select 
                value={selectedUser.role} 
                onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              >
                <option value="admin">Admin</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
                <option value="parent">Parent</option>
                <option value="accountant">Accountant</option>
              </select>
            </div>
            <div className="flex items-center gap-4 py-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={selectedUser.isActive} 
                  onChange={(e) => setSelectedUser({...selectedUser, isActive: e.target.checked})}
                  className="w-4 h-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500" 
                />
                <span className="text-sm text-surface-700">Active Account</span>
              </label>
            </div>
            <div className="pt-2 border-t border-surface-100 mt-2">
               <Input label="Reset Password" type="password" placeholder="Leave blank to keep current" onChange={(e) => setSelectedUser({...selectedUser, password: e.target.value})} />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="ghost" onClick={() => setShowEditModal(false)}>Cancel</Button>
              <Button type="submit" disabled={isUpdating}>{isUpdating ? 'Updating...' : 'Save Changes'}</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default UsersPage;
