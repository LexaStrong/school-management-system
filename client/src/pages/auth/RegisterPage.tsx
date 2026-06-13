import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, User, Phone, ArrowRight, School } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  password: z.string().min(8, 'Min 8 characters').regex(/[A-Z]/, 'Need 1 uppercase').regex(/[0-9]/, 'Need 1 number'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

type RegisterForm = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser, isLoading } = useAuthStore();
  const [showPw, setShowPw] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser({ email: data.email, password: data.password, firstName: data.firstName, lastName: data.lastName, phone: data.phone, role: 'admin' });
      toast.success('Account created!');
      navigate('/dashboard');
    } catch { toast.error('Registration failed.'); }
  };

  return (
    <div>
      <div className="lg:hidden flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
          <School className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold font-display text-surface-900">EduManager</h1>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold font-display text-surface-900">Create your account</h2>
        <p className="text-surface-500 mt-2">Set up your school's management platform</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" placeholder="Kwame" error={errors.firstName?.message} leftIcon={<User className="w-4 h-4" />} {...register('firstName')} />
          <Input label="Last Name" placeholder="Asante" error={errors.lastName?.message} {...register('lastName')} />
        </div>
        <Input label="Email" type="email" placeholder="you@school.edu.gh" error={errors.email?.message} leftIcon={<Mail className="w-4 h-4" />} {...register('email')} />
        <Input label="Phone" type="tel" placeholder="+233 XX XXX XXXX" hint="Optional" leftIcon={<Phone className="w-4 h-4" />} {...register('phone')} />
        <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Min 8 chars" error={errors.password?.message} leftIcon={<Lock className="w-4 h-4" />} rightIcon={<button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>} {...register('password')} />
        <Input label="Confirm Password" type="password" placeholder="Re-enter password" error={errors.confirmPassword?.message} leftIcon={<Lock className="w-4 h-4" />} {...register('confirmPassword')} />
        <div className="pt-2">
          <Button type="submit" fullWidth size="lg" isLoading={isLoading} rightIcon={<ArrowRight className="w-4 h-4" />}>Create Account</Button>
        </div>
      </form>
      <p className="mt-6 text-center text-sm text-surface-500">Already have an account?{' '}<Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">Sign in</Link></p>
    </div>
  );
};

export default RegisterPage;
