"use client";

import Link from 'next/link';
import { School, ShieldCheck, Zap, Globe, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function LandingPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 font-sans text-surface-900 dark:text-surface-50 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 dark:bg-surface-950/80 backdrop-blur-md border-b border-surface-200/50 dark:border-surface-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-md">
                <School className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-surface-900 dark:text-white">EduManager</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-sm font-medium text-surface-600 dark:text-surface-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Features</a>
              <a href="#testimonials" className="text-sm font-medium text-surface-600 dark:text-surface-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Testimonials</a>
              <a href="#security" className="text-sm font-medium text-surface-600 dark:text-surface-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Security</a>
            </div>
            <div className="flex items-center space-x-4">
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 text-surface-500 hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400 transition-colors"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              )}
              <Link href="/login" className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-white bg-gradient-primary rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-500/10 px-3 py-1 rounded-full mb-8 border border-primary-100 dark:border-primary-500/20">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            <span className="text-xs font-semibold text-primary-700 dark:text-primary-400 uppercase tracking-wider">EduManager v2.0 is Live</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            The Digital Campus, <br className="hidden md:block" />
            <span className="text-gradient">Perfected.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-surface-600 dark:text-surface-400 mb-10 leading-relaxed">
            Unify your entire school ecosystem. EduManager provides role-tailored dashboards for administrators, teachers, parents, and students—all in one secure platform.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              href="/login" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-gradient-primary rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all group"
            >
              <span>Access Your Dashboard</span>
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="#demo" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-surface-700 dark:text-surface-300 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-2xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors"
            >
              Request a Demo
            </a>
          </div>

          {/* Social Proof */}
          <div className="mt-20 pt-10 border-t border-surface-200/50 dark:border-surface-800/50">
            <p className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-6">Trusted by 500+ Institutions Worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Dummy logos using text/icons for demo */}
              <div className="flex items-center space-x-2 font-bold text-xl"><Globe className="w-6 h-6" /><span>GlobalEd</span></div>
              <div className="flex items-center space-x-2 font-bold text-xl italic text-serif"><span>St. Mary's Academy</span></div>
              <div className="flex items-center space-x-2 font-bold text-xl"><span>TechHigh</span></div>
              <div className="flex items-center space-x-2 font-bold text-xl tracking-widest uppercase"><span>FuturePrep</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-surface-900 border-y border-surface-200/50 dark:border-surface-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Tailored for Every Role</h2>
            <p className="text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
              EduManager doesn't force a one-size-fits-all interface. We dynamically adapt the platform's UI to perfectly match the user's workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Mobile-First Students & Parents</h3>
              <p className="text-surface-600 dark:text-surface-400 mb-6 leading-relaxed">
                A sleek, card-based interface inspired by modern banking apps. Quick access to grades, timetables, and one-tap fee payments.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-surface-700 dark:text-surface-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" /> Real-time grade tracking</li>
                <li className="flex items-center text-sm text-surface-700 dark:text-surface-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" /> Digital fee receipts</li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
              <div className="w-14 h-14 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center mb-6">
                <School className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Efficient Teacher Portal</h3>
              <p className="text-surface-600 dark:text-surface-400 mb-6 leading-relaxed">
                A Google Classroom-style grid system. Designed specifically for rapid grading, attendance marking, and seamless content distribution.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-surface-700 dark:text-surface-300"><CheckCircle2 className="w-4 h-4 text-primary-500 mr-2" /> Bulk attendance tools</li>
                <li className="flex items-center text-sm text-surface-700 dark:text-surface-300"><CheckCircle2 className="w-4 h-4 text-primary-500 mr-2" /> Smart gradebook</li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300 border-primary-500/30 shadow-[0_0_30px_rgba(37,99,235,0.1)]">
              <div className="absolute top-0 right-0 bg-primary-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Most Powerful</div>
              <div className="w-14 h-14 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">BI-Driven Administration</h3>
              <p className="text-surface-600 dark:text-surface-400 mb-6 leading-relaxed">
                A data-heavy Business Intelligence command center. Track revenue, monitor school-wide attendance, and manage enrollment via complex data tables.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-surface-700 dark:text-surface-300"><CheckCircle2 className="w-4 h-4 text-purple-500 mr-2" /> Advanced analytics</li>
                <li className="flex items-center text-sm text-surface-700 dark:text-surface-300"><CheckCircle2 className="w-4 h-4 text-purple-500 mr-2" /> Immutable audit logs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-5 dark:opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-extrabold mb-6">Ready to Transform Your School?</h2>
          <p className="text-lg text-surface-600 dark:text-surface-400 mb-10">
            Join the hundreds of forward-thinking institutions leveraging EduManager to streamline their daily operations.
          </p>
          <Link 
            href="/login" 
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-surface-900 dark:bg-white dark:text-surface-900 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            Start Free Trial
          </Link>
          <p className="mt-6 text-sm text-surface-500">No credit card required. Setup takes under 5 minutes.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-surface-950 border-t border-surface-200/50 dark:border-surface-800/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <School className="w-5 h-5 text-primary-500" />
            <span className="font-bold text-lg">EduManager</span>
          </div>
          <div className="text-sm text-surface-500 dark:text-surface-400">
            &copy; {new Date().getFullYear()} EduManager Technologies Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
