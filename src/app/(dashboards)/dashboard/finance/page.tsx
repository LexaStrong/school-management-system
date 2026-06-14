"use client";

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { CreditCard, DollarSign, TrendingUp, Download, Plus, Search, Filter, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import Image from 'next/image';

export default function FinancePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'fee_structures'>('overview');
  
  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Financial Hub</h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Manage fee collections, track outstanding payments, and generate invoices.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center justify-center space-x-2 bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300 px-4 py-2.5 rounded-xl font-medium hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors shadow-sm border border-surface-200 dark:border-surface-700">
            <Download className="w-5 h-5" />
            <span>Export Report</span>
          </button>
          <button className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
            <Plus className="w-5 h-5" />
            <span>Record Payment</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 border-emerald-200/50 dark:border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Total Collected (Term 1)</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">₵ 145,200</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-red-200/50 dark:border-red-500/20 bg-red-50/50 dark:bg-red-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-red-600 dark:text-red-400">Total Outstanding</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">₵ 34,500</p>
            </div>
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 border-primary-200/50 dark:border-primary-500/20 bg-primary-50/50 dark:bg-primary-500/5 relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-sm font-medium text-primary-600 dark:text-primary-400">Collection Rate</p>
              <p className="text-3xl font-bold text-surface-900 dark:text-surface-50 mt-1">81%</p>
            </div>
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex space-x-2 border-b border-surface-200/50 dark:border-surface-700/50 pb-px">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'overview'
              ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
              : 'border-transparent text-surface-500 hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-300'
          }`}
        >
          Recent Transactions
        </button>
        <button
          onClick={() => setActiveTab('fee_structures')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'fee_structures'
              ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
              : 'border-transparent text-surface-500 hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-300'
          }`}
        >
          Fee Structures
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input 
              type="text" 
              placeholder="Search by student name, ID, or receipt..."
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <button className="ml-3 inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 rounded-xl text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50/80 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wider border-b border-surface-200/50 dark:border-surface-700/50">
                  <th className="px-6 py-4 font-medium">Receipt No.</th>
                  <th className="px-6 py-4 font-medium">Student Info</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Method</th>
                  <th className="px-6 py-4 font-medium">Amount (GHS)</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/50 dark:divide-surface-700/50">
                {[
                  { id: 'REC-0012', name: 'Kwame Mensah', class: 'JHS 2 (B8)', date: 'Today, 10:42 AM', method: 'Mobile Money', amount: '450.00', status: 'completed' },
                  { id: 'REC-0011', name: 'Ama Serwaa', class: 'Primary 4 (B4)', date: 'Today, 09:15 AM', method: 'Cash', amount: '1,200.00', status: 'completed' },
                  { id: 'REC-0010', name: 'Yaw Osei', class: 'KG 2', date: 'Yesterday', method: 'Bank Transfer', amount: '800.00', status: 'pending' },
                ].map((payment) => (
                  <tr key={payment.id} className="hover:bg-surface-50/50 dark:hover:bg-surface-800/30 transition-colors cursor-pointer">
                    <td className="px-6 py-4 font-mono text-sm text-surface-600 dark:text-surface-300 font-bold">
                      {payment.id}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-surface-900 dark:text-surface-50">{payment.name}</p>
                        <p className="text-xs text-surface-500 dark:text-surface-400">{payment.class}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                      {payment.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface-100 dark:bg-surface-800 text-surface-800 dark:text-surface-200 border border-surface-200 dark:border-surface-700">
                        {payment.method}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-surface-900 dark:text-surface-50">
                      ₵ {payment.amount}
                    </td>
                    <td className="px-6 py-4">
                      {payment.status === 'completed' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
                          <Clock className="w-3 h-3 mr-1" /> Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'fee_structures' && (
          <div className="p-12 text-center text-surface-500">
            <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-surface-400" />
            </div>
            <p className="font-medium text-surface-900 dark:text-surface-50">Fee Structures</p>
            <p className="text-sm mt-1">Configure class-specific bills (Tuition, Feeding, PTA) to generate invoices.</p>
          </div>
        )}
      </div>
    </div>
  );
}
