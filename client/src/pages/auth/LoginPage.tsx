import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, ArrowRight, School } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch {
      toast.error('Invalid credentials. Please try again.');
    }
  };

  // Demo login handler
  const handleDemoLogin = async (role: string) => {
    const demoCredentials: Record<string, { email: string; password: string }> = {
      admin: { email: 'admin@edu.gh', password: 'password123' },
      teacher: { email: 'akosua.mensah@edu.gh', password: 'password123' },
      student: { email: 'ama.serwaa@student.edu.gh', password: 'password123' },
      parent: { email: 'parent@edu.gh', password: 'password123' },
    };

    try {
      await login(demoCredentials[role]);
      toast.success(`Logged in as ${role}!`);
      navigate('/dashboard');
    } catch (err) {
      console.error('FRONTEND LOGIN ERROR:', err);
      toast.error('Demo login failed. Make sure the database is seeded.');
    }
  };

  return (
    <div>
      {/* Mobile logo */}
      <div className="lg:hidden flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
          <School className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold font-display text-surface-900">EduManager</h1>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold font-display text-surface-900">
          Welcome back
        </h2>
        <p className="text-surface-500 mt-2">
          Sign in to your account to continue
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@school.edu.gh"
          error={errors.email?.message}
          leftIcon={<Mail className="w-4 h-4" />}
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          error={errors.password?.message}
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="hover:text-surface-600 transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          {...register('password')}
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-surface-600">Remember me</span>
          </label>
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-danger-50 border border-danger-200 text-sm text-danger-700">
            {error}
          </div>
        )}

        <Button
          type="submit"
          fullWidth
          size="lg"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Sign In
        </Button>
      </form>

      {/* Demo access */}
      <div className="mt-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-surface-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-surface-400 font-medium">Quick Demo Access</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            { role: 'admin', label: 'Admin', color: 'from-primary-500 to-primary-600' },
            { role: 'teacher', label: 'Teacher', color: 'from-success-500 to-success-600' },
            { role: 'student', label: 'Student', color: 'from-accent-500 to-accent-600' },
            { role: 'parent', label: 'Parent', color: 'from-warning-500 to-warning-600' },
          ].map((demo) => (
            <button
              key={demo.role}
              onClick={() => handleDemoLogin(demo.role)}
              className={`px-4 py-2.5 rounded-xl bg-gradient-to-r ${demo.color} text-white text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200`}
            >
              {demo.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-surface-500">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          Contact your administrator
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
