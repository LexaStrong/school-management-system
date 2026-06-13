"use client";

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { Loader2, DollarSign, ArrowUpRight, ArrowDownRight, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function FinancePage() {
  const [activeTab, setActiveTab] = useState<'payments' | 'feeStructures'>('payments');

  const { data: payments, isLoading: paymentsLoading } = useQuery({
    queryKey: ['payments'],
    queryFn: async () => {
      const res = await api.get('/finance/payments');
      return res.data;
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Financial Management</h1>
          <p className="mt-1 text-sm text-gray-500">Track payments, fee structures, and expenses.</p>
        </div>
        <button className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <CreditCard className="w-5 h-5" />
          <span>Record Payment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-emerald-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-100 px-2.5 py-0.5 rounded-full">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              12%
            </span>
          </div>
          <p className="text-emerald-600 text-sm font-medium">Total Collected (This Term)</p>
          <p className="text-3xl font-bold text-emerald-900 mt-1">GHS 142,500</p>
        </div>
        
        <div className="bg-red-50 rounded-xl p-6 border border-red-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-red-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-red-600 bg-red-100 px-2.5 py-0.5 rounded-full">
              <ArrowDownRight className="w-4 h-4 mr-1" />
              4%
            </span>
          </div>
          <p className="text-red-600 text-sm font-medium">Outstanding Balances</p>
          <p className="text-3xl font-bold text-red-900 mt-1">GHS 35,400</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-blue-600 text-sm font-medium">Total Expenses (This Term)</p>
          <p className="text-3xl font-bold text-blue-900 mt-1">GHS 24,100</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          <button 
            className={`px-6 py-4 text-sm font-medium ${activeTab === 'payments' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('payments')}
          >
            Recent Payments
          </button>
          <button 
            className={`px-6 py-4 text-sm font-medium ${activeTab === 'feeStructures' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('feeStructures')}
          >
            Fee Structures
          </button>
        </div>

        <div className="p-0">
          {activeTab === 'payments' && (
            <div>
              {paymentsLoading ? (
                <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider border-b">
                      <th className="px-6 py-4 font-medium">Receipt No.</th>
                      <th className="px-6 py-4 font-medium">Student</th>
                      <th className="px-6 py-4 font-medium">Amount</th>
                      <th className="px-6 py-4 font-medium">Method</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                      <th className="px-6 py-4 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {!payments || payments.length === 0 ? (
                      <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">No recent payments found.</td></tr>
                    ) : (
                      payments?.map((payment: any) => (
                        <tr key={payment.id} className="hover:bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{payment.receiptNumber}</td>
                          <td className="px-6 py-4 text-gray-900">{payment.student?.user?.firstName} {payment.student?.user?.lastName}</td>
                          <td className="px-6 py-4 font-semibold text-gray-900">GHS {payment.amount.toFixed(2)}</td>
                          <td className="px-6 py-4 text-gray-500 capitalize">{payment.paymentMethod}</td>
                          <td className="px-6 py-4 text-gray-500">{new Date(payment.paidAt).toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-right">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              payment.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {payment.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'feeStructures' && (
            <div className="p-8 text-center text-gray-500">
              Fee Structures module interface will go here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
