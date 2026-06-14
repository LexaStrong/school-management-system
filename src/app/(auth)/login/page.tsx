"use client";

import { useState, Suspense, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api } from '@/lib/axios';
import { useAuthStore } from '@/store/useAuthStore';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const loginSchema = z.object({
  email: z.string().min(3, 'Please enter a valid Username/Email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginContent() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      const response = await api.post('/auth/login', data);
      
      const { token, user } = response.data;
      login(token, user);
      
      const hasOnboarded = localStorage.getItem(`onboarded_${user.id}`);
      if (!hasOnboarded) {
        router.push('/dashboard'); // Direct to dashboard since we haven't built onboarding yet
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
    }
  };

  const inputClasses = "w-full bg-transparent border-b border-gray-600 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#a06aec] transition-colors text-sm";

  return (
    <div className="w-full min-h-screen flex flex-col md:flex-row bg-[#1e1e1e]">
      {/* Left Form Panel */}
      <div className="w-full md:w-[40%] flex flex-col justify-center items-center p-8 lg:p-16 relative z-10 bg-[#1e1e1e]">
        <div className="w-full max-w-sm">
          <h1 className="text-white text-3xl font-bold mb-2">Login</h1>
          <p className="text-gray-400 text-sm mb-10">Enter your account details</p>

          {error && (
            <div className="mb-6 p-3 text-sm text-red-200 bg-red-900/30 border border-red-800/50 rounded-lg">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input
                {...register('email')}
                type="text"
                className={inputClasses}
                placeholder="Username"
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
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

            <div className="flex justify-start pt-2">
              <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">Forgot Password?</a>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#a06aec] hover:bg-[#8e52df] text-white font-medium py-3 rounded-lg mt-8 transition-colors flex items-center justify-center text-sm"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Login'}
            </button>
          </form>

          <div className="mt-20 flex items-center justify-between">
            <span className="text-gray-500 text-xs">Don't have an account?</span>
            <Link href="/register" className="px-5 py-2 bg-[#2a2b30] hover:bg-[#34353a] text-gray-300 text-xs rounded-lg transition-colors border border-gray-800">
              Sign up
            </Link>
          </div>
          
          <div className="mt-8 text-center text-xs text-gray-600">
            <p>Demo Account: admin@edu.gh</p>
            <p>Password: password123</p>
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
            <p className="text-white/90 text-xs tracking-wide">Login to access your account</p>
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

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="w-full min-h-screen flex items-center justify-center bg-[#1e1e1e]">
        <Loader2 className="w-8 h-8 text-[#a06aec] animate-spin" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
