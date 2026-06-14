"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/axios';
import { ArrowLeft, Save, User, MapPin, Users, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function EnrollStudentPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      await api.post('/students', data);
      router.push('/dashboard/students');
      router.refresh();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to enroll student. Please check the required fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all text-surface-900 dark:text-surface-50";
  const labelClasses = "block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5";

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/students" className="p-2 bg-surface-100 dark:bg-surface-800 text-surface-500 hover:text-surface-900 dark:hover:text-surface-50 rounded-xl transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Enroll New Student</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Add a new student to the platform and generate their credentials.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Details */}
        <div className="glass-panel p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-6 border-b border-surface-200/50 dark:border-surface-700/50 pb-4">
            <div className="p-2 bg-primary-50 dark:bg-primary-500/10 rounded-lg text-primary-600 dark:text-primary-400">
              <User className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">Personal Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelClasses}>First Name *</label>
              <input name="firstName" required type="text" className={inputClasses} placeholder="e.g. Ama" />
            </div>
            <div>
              <label className={labelClasses}>Last Name *</label>
              <input name="lastName" required type="text" className={inputClasses} placeholder="e.g. Serwaa" />
            </div>
            <div>
              <label className={labelClasses}>Email Address *</label>
              <input name="email" required type="email" className={inputClasses} placeholder="e.g. ama.serwaa@student.edu.gh" />
            </div>
            <div>
              <label className={labelClasses}>Admission Number *</label>
              <input name="admissionNumber" required type="text" className={inputClasses} placeholder="e.g. ST-2026-001" />
            </div>
            <div>
              <label className={labelClasses}>Gender</label>
              <select name="gender" className={inputClasses}>
                <option value="">Select Gender...</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
            <div>
              <label className={labelClasses}>Date of Birth</label>
              <input name="dateOfBirth" type="date" className={inputClasses} />
            </div>
          </div>
        </div>

        {/* Contact & Location */}
        <div className="glass-panel p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-6 border-b border-surface-200/50 dark:border-surface-700/50 pb-4">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">Contact & Location</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className={labelClasses}>Residential Address</label>
              <input name="address" type="text" className={inputClasses} placeholder="e.g. 123 Independence Ave, Ridge" />
            </div>
            <div>
              <label className={labelClasses}>City / Town</label>
              <input name="city" type="text" className={inputClasses} placeholder="e.g. Accra" />
            </div>
          </div>
        </div>

        {/* Primary Guardian */}
        <div className="glass-panel p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-6 border-b border-surface-200/50 dark:border-surface-700/50 pb-4">
            <div className="p-2 bg-purple-50 dark:bg-purple-500/10 rounded-lg text-purple-600 dark:text-purple-400">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">Primary Guardian</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelClasses}>Guardian Name</label>
              <input name="guardianName" type="text" className={inputClasses} placeholder="e.g. Kwame Mensah" />
            </div>
            <div>
              <label className={labelClasses}>Guardian Phone</label>
              <input name="guardianPhone" type="tel" className={inputClasses} placeholder="e.g. 024 123 4567" />
            </div>
            <div>
              <label className={labelClasses}>Relationship</label>
              <select name="guardianRelation" className={inputClasses}>
                <option value="father">Father</option>
                <option value="mother">Mother</option>
                <option value="guardian">Other Guardian</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4 pt-4">
          <Link href="/dashboard/students" className="px-6 py-2.5 text-surface-600 dark:text-surface-300 font-medium hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
            Cancel
          </Link>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-8 py-2.5 rounded-xl font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            <span>{isSubmitting ? 'Enrolling...' : 'Enroll Student'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
