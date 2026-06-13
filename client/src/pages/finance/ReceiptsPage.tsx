import React, { useState, useEffect } from 'react';
import { Search, Download, Printer } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ReceiptPDF from '../../components/pdf/ReceiptPDF';

const ReceiptsPage: React.FC = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const { data } = await api.get('/finance/payments');
      setPayments(data.data);
    } catch (err) {
      toast.error('Failed to fetch receipts');
    } finally {
      setLoading(false);
    }
  };

  // Remove handlePrint since we will use PDFDownloadLink

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Payment Receipts</h1>
          <p className="text-sm text-surface-500">View and print student payment receipts</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" /> Export Bulk
          </button>
        </div>
      </div>

      <div className="card">
        <div className="p-4 border-b border-surface-100 flex justify-between items-center">
          <div className="relative">
            <Search className="w-4 h-4 text-surface-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search by receipt # or student..." className="input pl-9 w-64" />
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Receipt #</th>
                <th>Date</th>
                <th>Student</th>
                <th>Class</th>
                <th>Method</th>
                <th className="text-right">Amount (GHS)</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="text-center py-4">Loading...</td></tr>
              ) : payments.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-4">No receipts found</td></tr>
              ) : (
                payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="font-medium text-primary-600">{payment.receipt}</td>
                    <td>{format(new Date(payment.date), 'MMM dd, yyyy')}</td>
                    <td>
                      <div>
                        <div className="font-medium text-surface-900">{payment.studentName}</div>
                        <div className="text-xs text-surface-500">{payment.admissionNumber}</div>
                      </div>
                    </td>
                    <td>{payment.class}</td>
                    <td className="capitalize">{payment.method}</td>
                    <td className="text-right font-medium text-surface-900">
                      {payment.amount.toFixed(2)}
                    </td>
                    <td className="text-right">
                      <PDFDownloadLink 
                        document={<ReceiptPDF 
                          receiptNumber={payment.receipt}
                          date={format(new Date(payment.date), 'MMM dd, yyyy')}
                          studentName={payment.studentName}
                          admissionNumber={payment.admissionNumber}
                          className={payment.class}
                          method={payment.method}
                          amount={payment.amount}
                        />}
                        fileName={`Receipt_${payment.receipt}.pdf`}
                        className="p-2 text-surface-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors inline-block"
                        title="Download Receipt"
                      >
                        {({ loading }) => (loading ? <span className="text-xs">Wait...</span> : <Printer className="w-4 h-4" />)}
                      </PDFDownloadLink>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReceiptsPage;
