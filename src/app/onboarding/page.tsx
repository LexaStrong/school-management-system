"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import AuthGuard from '@/components/layout/AuthGuard';
import { Camera, CheckCircle, ChevronRight, Shield, User, Loader2, Sparkles } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [profileData, setProfileData] = useState({
    phone: (user as any)?.phone || '',
    emergencyContact: '',
    department: '',
    officeContact: '',
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleFinish = async () => {
    setIsSubmitting(true);
    // Simulate API call to save profile & mark onboarded
    setTimeout(() => {
      if (user) {
        localStorage.setItem(`onboarded_${user.id}`, 'true');
      }
      setIsSubmitting(false);
      router.push('/dashboard');
    }, 1500);
  };

  const renderWelcome = () => (
    <div className="text-center animate-fade-in space-y-8 max-w-lg mx-auto">
      <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto shadow-xl ring-8 ring-primary-500/20">
        <Sparkles className="w-12 h-12 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50">
          👋 Welcome, {user?.firstName || 'User'}!
        </h1>
        <p className="mt-4 text-surface-500 dark:text-surface-400 text-lg">
          Your school has invited you to join the digital campus. Let's get your account set up so you can start using the system.
        </p>
      </div>
      <button 
        onClick={handleNext}
        className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white bg-gradient-primary rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
      >
        <span>Let's Get Started</span>
        <ChevronRight className="ml-2 w-5 h-5" />
      </button>
    </div>
  );

  const renderProfileSetup = () => {
    return (
      <div className="animate-slide-up max-w-xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Complete Your Profile</h2>
          <p className="mt-2 text-surface-500 dark:text-surface-400">Please verify and complete your {user?.role} details.</p>
        </div>

        <div className="glass-panel p-8 space-y-6 relative overflow-hidden">
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="relative group cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-surface-200 dark:bg-surface-700 flex items-center justify-center text-surface-500 overflow-hidden ring-4 ring-white dark:ring-surface-900 shadow-lg">
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-10 h-10" />
                )}
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-xs font-medium text-surface-500 mt-3">Upload Picture</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Full Name</label>
              <input type="text" disabled value={`${user?.firstName || ''} ${user?.lastName || ''}`} className="w-full px-4 py-2.5 bg-surface-100 dark:bg-surface-800 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-500" />
            </div>
            
            {user?.role === 'student' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Student ID</label>
                  <input type="text" disabled value="ST-2025-01" className="w-full px-4 py-2.5 bg-surface-100 dark:bg-surface-800 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Emergency Contact Number *</label>
                  <input type="tel" value={profileData.emergencyContact} onChange={e => setProfileData({...profileData, emergencyContact: e.target.value})} placeholder="e.g. 024 123 4567" className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </>
            )}

            {user?.role === 'teacher' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Department</label>
                  <input type="text" value={profileData.department} onChange={e => setProfileData({...profileData, department: e.target.value})} placeholder="e.g. Science" className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Office Contact / Phone *</label>
                  <input type="tel" value={profileData.phone} onChange={e => setProfileData({...profileData, phone: e.target.value})} placeholder="e.g. 024 123 4567" className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </>
            )}

            {['admin', 'parent'].includes(user?.role || '') && (
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Phone Number *</label>
                <input type="tel" value={profileData.phone} onChange={e => setProfileData({...profileData, phone: e.target.value})} placeholder="e.g. 024 123 4567" className="w-full px-4 py-2.5 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button onClick={handleNext} className="inline-flex items-center px-8 py-3 text-white bg-gradient-primary rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
            Continue <ChevronRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const renderSecurity = () => (
    <div className="animate-slide-up max-w-xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Security Setup</h2>
        <p className="mt-2 text-surface-500 dark:text-surface-400">Keep your account safe.</p>
      </div>

      <div className="glass-panel p-8 space-y-6">
        <div className="flex items-start space-x-4 p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-200 dark:border-emerald-500/20">
          <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-emerald-800 dark:text-emerald-300">Password is secure</h3>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">You used a strong password during signup/login.</p>
          </div>
        </div>

        <div>
          <h3 className="font-medium text-surface-900 dark:text-surface-50 mb-4">Two-Factor Authentication (Optional)</h3>
          <div className="flex items-center justify-between p-4 border border-surface-200 dark:border-surface-700 rounded-xl">
            <div>
              <p className="font-medium text-surface-800 dark:text-surface-200">Authenticator App</p>
              <p className="text-sm text-surface-500">Get codes from an app like Google Authenticator</p>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 dark:bg-primary-500/10 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-colors">
              Set Up
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={handleBack} className="px-6 py-3 text-surface-600 dark:text-surface-400 font-medium hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
          Back
        </button>
        <button onClick={handleFinish} disabled={isSubmitting} className="inline-flex items-center px-8 py-3 text-white bg-gradient-emerald rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0">
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <CheckCircle className="w-5 h-5 mr-2" />}
          Finish Setup
        </button>
      </div>
    </div>
  );

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 sm:p-8">
        
        {/* Progress Steps Indicator */}
        <div className="absolute top-10 left-0 right-0 flex justify-center mb-12">
          <div className="flex items-center space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center">
                <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  step >= i ? 'bg-primary-500 ring-4 ring-primary-500/20' : 'bg-surface-200 dark:bg-surface-700'
                }`} />
                {i < 3 && (
                  <div className={`w-12 sm:w-20 h-1 mx-1 rounded-full transition-all duration-300 ${
                    step > i ? 'bg-primary-500' : 'bg-surface-200 dark:bg-surface-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="w-full mt-16">
          {step === 1 && renderWelcome()}
          {step === 2 && renderProfileSetup()}
          {step === 3 && renderSecurity()}
        </div>
      </div>
    </AuthGuard>
  );
}
