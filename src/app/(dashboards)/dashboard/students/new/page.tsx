"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api } from '@/lib/axios';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const enrollmentSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email'),
  admissionNumber: z.string().min(1, 'Admission number is required'),
  gender: z.enum(['male', 'female', 'other']),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  address: z.string().optional(),
  city: z.string().optional(),
  guardianName: z.string().min(2, 'Guardian name is required'),
  guardianPhone: z.string().min(10, 'Guardian phone is required'),
  guardianRelation: z.string().min(1, 'Relationship is required'),
});

type EnrollmentFormValues = z.infer<typeof enrollmentSchema>;

export default function EnrollStudentPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnrollmentFormValues>({
    resolver: zodResolver(enrollmentSchema),
  });

  const onSubmit = async (data: EnrollmentFormValues) => {
    try {
      setError(null);
      await api.post('/students', data);
      router.push('/dashboard/students');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to enroll student');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/students" className="p-2 bg-white rounded-lg border hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enroll New Student</h1>
          <p className="mt-1 text-sm text-gray-500">Enter the student's details to create a new profile.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">First Name</label>
                <input {...register('firstName')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Last Name</label>
                <input {...register('lastName')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email Address (Student)</label>
                <input {...register('email')} type="email" className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Admission Number</label>
                <input {...register('admissionNumber')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.admissionNumber && <p className="mt-1 text-sm text-red-600">{errors.admissionNumber.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Gender</label>
                <select {...register('gender')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white">
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                <input {...register('dateOfBirth')} type="date" className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.dateOfBirth && <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>}
              </div>
            </div>
          </div>

          {/* Primary Guardian */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b">Primary Guardian</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Guardian Name</label>
                <input {...register('guardianName')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.guardianName && <p className="mt-1 text-sm text-red-600">{errors.guardianName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Relationship</label>
                <select {...register('guardianRelation')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white">
                  <option value="">Select Relationship</option>
                  <option value="father">Father</option>
                  <option value="mother">Mother</option>
                  <option value="guardian">Guardian</option>
                  <option value="other">Other</option>
                </select>
                {errors.guardianRelation && <p className="mt-1 text-sm text-red-600">{errors.guardianRelation.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input {...register('guardianPhone')} className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                {errors.guardianPhone && <p className="mt-1 text-sm text-red-600">{errors.guardianPhone.message}</p>}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Complete Enrollment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
