import React, { useState } from 'react';
import { School, Bell, Shield, Database, Save, Palette } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import toast from 'react-hot-toast';

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success('Settings saved successfully!');
      setIsSaving(false);
    }, 1000);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <School className="w-4 h-4" /> },
    { id: 'academic', label: 'Academic', icon: <Database className="w-4 h-4" /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6 page-enter">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">System Settings</h1>
          <p className="text-surface-500 mt-1">Configure your school management environment</p>
        </div>
        <Button leftIcon={<Save className="w-4 h-4" />} onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save All Changes'}
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-700 shadow-sm'
                  : 'text-surface-500 hover:bg-surface-50 hover:text-surface-700'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'general' && (
            <Card className="animate-fade-in">
              <h3 className="text-lg font-bold text-surface-900 mb-6">School Information</h3>
              <div className="space-y-4 max-w-2xl">
                <Input label="School Name" defaultValue="EduManager International School" />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Short Name" defaultValue="EMIS" />
                  <Input label="School Code" defaultValue="SCH-2026" />
                </div>
                <Input label="Email Address" defaultValue="admin@edumanager.edu.gh" />
                <Input label="Phone Number" defaultValue="+233 24 555 0123" />
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-surface-700">Address</label>
                  <textarea 
                    rows={3} 
                    className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 resize-none"
                    defaultValue="No. 15 Sunflower Street, East Legon, Accra - Ghana"
                  />
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-surface-100">
                <h3 className="text-lg font-bold text-surface-900 mb-4">Branding</h3>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-2xl bg-surface-50 border-2 border-dashed border-surface-200 flex items-center justify-center text-surface-400">
                    Logo
                  </div>
                  <div className="space-y-2">
                    <Button variant="secondary" size="sm">Upload New Logo</Button>
                    <p className="text-xs text-surface-400">Recommended size: 512x512px. PNG or SVG.</p>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'academic' && (
            <Card className="animate-fade-in">
              <h3 className="text-lg font-bold text-surface-900 mb-6">Academic Configuration</h3>
              <div className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-surface-700">Current Academic Year</label>
                    <select className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
                      <option>2025/2026</option>
                      <option>2026/2027</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-surface-700">Current Term</label>
                    <select className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30">
                      <option>Term 1</option>
                      <option selected>Term 2</option>
                      <option>Term 3</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Term Start Date" type="date" defaultValue="2026-05-01" />
                  <Input label="Term End Date" type="date" defaultValue="2026-08-15" />
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-surface-700">Grading System</h4>
                  <div className="space-y-2">
                    {[
                      { range: '80 - 100', grade: 'A1', remarks: 'Excellent' },
                      { range: '70 - 79', grade: 'B2', remarks: 'Very Good' },
                      { range: '60 - 69', grade: 'B3', remarks: 'Good' },
                    ].map((g, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-surface-50">
                        <div className="flex-1 text-sm font-medium">{g.range}</div>
                        <div className="w-12 text-center text-primary-600 font-bold">{g.grade}</div>
                        <div className="flex-1 text-sm text-surface-500">{g.remarks}</div>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm">+ Edit Grading Scale</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="animate-fade-in">
              <h3 className="text-lg font-bold text-surface-900 mb-6">Security Settings</h3>
              <div className="space-y-4 max-w-2xl">
                <div className="flex items-center justify-between p-4 rounded-xl border border-surface-100">
                  <div>
                    <p className="text-sm font-semibold text-surface-800">Two-Factor Authentication</p>
                    <p className="text-xs text-surface-400 mt-0.5">Add an extra layer of security to your account.</p>
                  </div>
                  <div className="w-10 h-6 bg-surface-200 rounded-full relative cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1 shadow-sm transition-all"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-xl border border-surface-100">
                  <div>
                    <p className="text-sm font-semibold text-surface-800">Automatic Session Logout</p>
                    <p className="text-xs text-surface-400 mt-0.5">Logout after 30 minutes of inactivity.</p>
                  </div>
                  <div className="w-10 h-6 bg-primary-500 rounded-full relative cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm transition-all"></div>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
