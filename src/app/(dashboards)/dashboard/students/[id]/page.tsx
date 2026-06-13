"use client";

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, User, Phone, MapPin, Calendar, Activity, BookOpen } from 'lucide-react';
import { use } from 'react';

export default function StudentProfilePage() {
  const params = useParams();
  const id = params.id as string;

  const { data: student, isLoading } = useQuery({
    queryKey: ['student', id],
    queryFn: async () => {
      const response = await api.get(`/students/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Student Not Found</h2>
        <p className="mt-2 text-gray-500">The student you are looking for does not exist.</p>
        <Link href="/dashboard/students" className="mt-4 inline-block text-blue-600 hover:underline">
          Return to directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/students" className="p-2 bg-white rounded-lg border hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Profile</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl font-bold uppercase mb-4">
              {student.user?.firstName?.[0] || ''}{student.user?.lastName?.[0] || ''}
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              {student.user?.firstName} {student.user?.lastName}
            </h2>
            <p className="text-gray-500">{student.admissionNumber}</p>
            <span className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {student.status}
            </span>
          </div>

          <div className="border-t pt-6 space-y-4">
            <div className="flex items-center text-sm text-gray-600">
              <BookOpen className="w-5 h-5 text-gray-400 mr-3" />
              <span className="font-medium mr-2">Class:</span>
              {student.currentClass?.name || 'Unassigned'}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-5 h-5 text-gray-400 mr-3" />
              <span className="font-medium mr-2">Admitted:</span>
              {new Date(student.admissionDate).toLocaleDateString()}
            </div>
            {student.user?.email && (
              <div className="flex items-center text-sm text-gray-600">
                <User className="w-5 h-5 text-gray-400 mr-3" />
                <span className="font-medium mr-2">Email:</span>
                {student.user.email}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Tabs/Details */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs header */}
          <div className="flex border-b border-gray-100">
            <button className="px-6 py-4 text-sm font-medium text-blue-600 border-b-2 border-blue-600">
              Personal Information
            </button>
            <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700">
              Guardians
            </button>
            <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700">
              Academic Record
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Gender</p>
                <p className="mt-1 text-sm text-gray-900 capitalize">{student.gender || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Date of Birth</p>
                <p className="mt-1 text-sm text-gray-900">
                  {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'Not specified'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Nationality</p>
                <p className="mt-1 text-sm text-gray-900">{student.nationality}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Blood Group</p>
                <p className="mt-1 text-sm text-gray-900">{student.bloodGroup || 'Not specified'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-gray-500 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" /> Address
                </p>
                <p className="mt-1 text-sm text-gray-900">{student.address || 'Not specified'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-gray-500 flex items-center">
                  <Activity className="w-4 h-4 mr-1" /> Medical Conditions
                </p>
                <p className="mt-1 text-sm text-gray-900">{student.medicalConditions || 'None reported'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
