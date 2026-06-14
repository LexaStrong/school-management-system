"use client";

import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api } from '@/lib/axios';
import { useAuthStore } from '@/store/useAuthStore';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['student', 'teacher', 'parent', 'admin']),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

function RegisterContent() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'student' }
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setError(null);
      const response = await api.post('/auth/register', data);
      
      const { token, user } = response.data;
      login(token, user);
      
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to register. Please check your details.');
    }
  };

  const inputClasses = "w-full bg-transparent border-b border-gray-600 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#a06aec] transition-colors text-sm";
  const selectClasses = "w-full bg-transparent border-b border-gray-600 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#a06aec] transition-colors text-sm appearance-none";

  return (
    <div className="w-full min-h-screen flex flex-col md:flex-row bg-[#1e1e1e]">
      {/* Left Form Panel */}
      <div className="w-full md:w-[40%] flex flex-col justify-center items-center p-8 lg:p-16 relative z-10 bg-[#1e1e1e] overflow-y-auto">
        <div className="w-full max-w-sm my-auto py-8">
          <h1 className="text-white text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-gray-400 text-sm mb-10">Join the digital campus today</p>

          {error && (
            <div className="mb-6 p-3 text-sm text-red-200 bg-red-900/30 border border-red-800/50 rounded-lg">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  {...register('firstName')}
                  type="text"
                  className={inputClasses}
                  placeholder="First Name"
                />
                {errors.firstName && <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>}
              </div>
              <div>
                <input
                  {...register('lastName')}
                  type="text"
                  className={inputClasses}
                  placeholder="Last Name"
                />
                {errors.lastName && <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>}
              </div>
            </div>

            <div>
              <input
                {...register('email')}
                type="email"
                className={inputClasses}
                placeholder="Email Address"
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
            </div>
            
            <div>
              <select {...register('role')} className={selectClasses}>
                <option value="student" className="bg-[#1e1e1e] text-white">Student</option>
                <option value="teacher" className="bg-[#1e1e1e] text-white">Teacher</option>
                <option value="parent" className="bg-[#1e1e1e] text-white">Parent</option>
                <option value="admin" className="bg-[#1e1e1e] text-white">Administrator</option>
              </select>
              {errors.role && <p className="mt-1 text-xs text-red-400">{errors.role.message}</p>}
            </div>

            <div className="relative">
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                className={inputClasses}
                placeholder="Password"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-3 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#a06aec] hover:bg-[#8e52df] text-white font-medium py-3 rounded-lg mt-8 transition-colors flex items-center justify-center text-sm shadow-lg shadow-purple-900/20"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Register Now'}
            </button>
          </form>

          <div className="mt-20 flex items-center justify-between">
            <span className="text-gray-500 text-xs">Already have an account?</span>
            <Link href="/login" className="px-5 py-2 bg-[#2a2b30] hover:bg-[#34353a] text-gray-300 text-xs rounded-lg transition-colors border border-gray-800">
              Log in
            </Link>
          </div>
        </div>
      </div>

      {/* Right Graphic Panel */}
      <div className="hidden md:flex w-full md:w-[60%] bg-[#a06aec] relative items-center justify-center overflow-hidden">
        {/* Background Blobs (Simplified SVG shapes) */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white/10 rounded-[40%_60%_70%_30%] blur-3xl transform rotate-12"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-white/10 rounded-[60%_40%_30%_70%] blur-3xl transform -rotate-12"></div>
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-black/5 rounded-[50%_50%_50%_50%] blur-2xl"></div>

        <div className="relative z-10 w-full max-w-xl flex flex-col">
          <div className="mb-4 text-left ml-4">
            <h1 className="text-white text-5xl font-bold mb-2 leading-tight">Welcome to<br/>student portal</h1>
            <p className="text-white/90 text-xs tracking-wide">Register to create your new account</p>
          </div>
          
          <div className="relative w-full aspect-[4/3] mt-2">
            <Image 
              src="/student_portal_illustration.png" 
              alt="Student Portal Illustration" 
              layout="fill" 
              objectFit="contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="w-full min-h-screen flex items-center justify-center bg-[#1e1e1e]">
        <Loader2 className="w-8 h-8 text-[#a06aec] animate-spin" />
      </div>
    }>
      <RegisterContent />
    </Suspense>
  );
}
