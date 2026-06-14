"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { useState, useEffect } from 'react';
import { Map, X } from 'lucide-react';
import AdminDashboard from '@/components/dashboards/AdminDashboard';
import TeacherDashboard from '@/components/dashboards/TeacherDashboard';
import StudentDashboard from '@/components/dashboards/StudentDashboard';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState(1);

  useEffect(() => {
    // Show tour for first time users if not dismissed
    const tourDismissed = localStorage.getItem('tour_dismissed');
    if (!tourDismissed) setShowTour(true);
  }, []);

  const dismissTour = () => {
    setShowTour(false);
    localStorage.setItem('tour_dismissed', 'true');
  };

  const renderDashboardByRole = () => {
    if (!user) return null;

    switch (user.role) {
      case 'admin':
        return <AdminDashboard user={user} />;
      case 'teacher':
        return <TeacherDashboard user={user} />;
      case 'student':
      case 'parent':
        return <StudentDashboard user={user} />;
      default:
        // Fallback for demo
        return <AdminDashboard user={user} />;
    }
  };

  return (
    <div className="relative">
      {renderDashboardByRole()}

      {/* Interactive Walkthrough Overlay - Generic across all roles */}
      {showTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-950/40 backdrop-blur-sm animate-fade-in">
          <div className="glass bg-white dark:bg-surface-900 w-full max-w-md rounded-2xl p-6 shadow-2xl relative border-primary-500/30">
            <button onClick={dismissTour} className="absolute top-4 right-4 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300">
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white">
                <Map className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-surface-900 dark:text-surface-50">
                {tourStep === 1 && "👋 Welcome to your dashboard!"}
                {tourStep === 2 && "← Navigation Menu"}
                {tourStep === 3 && "📊 Statistics & Insights"}
                {tourStep === 4 && "🔔 Stay Updated"}
              </h3>
            </div>

            <p className="text-surface-600 dark:text-surface-400 mb-8 min-h-[60px]">
              {tourStep === 1 && "We've upgraded your portal with a beautiful new design. Let's take a quick 4-step tour to help you get familiar with the layout."}
              {tourStep === 2 && "The sidebar on your left contains all your essential modules. You can access your specific tools right from there."}
              {tourStep === 3 && "Your dashboard is personalized. It gives you an immediate snapshot of your most important metrics without digging for data."}
              {tourStep === 4 && "Check the bell icon in the top right corner for real-time notifications from teachers and administrators. You're all set!"}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex space-x-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className={`w-2 h-2 rounded-full transition-all ${tourStep === step ? 'w-6 bg-primary-600' : 'bg-surface-300 dark:bg-surface-700'}`} />
                ))}
              </div>
              <div className="space-x-3">
                <button onClick={dismissTour} className="text-sm font-medium text-surface-500 hover:text-surface-700 dark:hover:text-surface-300">
                  Skip Tour
                </button>
                {tourStep < 4 ? (
                  <button onClick={() => setTourStep(prev => prev + 1)} className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                    Next Step
                  </button>
                ) : (
                  <button onClick={dismissTour} className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                    Get Started
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
