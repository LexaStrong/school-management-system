import React, { useState } from 'react';
import { Search, Download, FileText, Printer, Mail, Share2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Avatar } from '../../components/ui/Badge';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ReportCardPDF from '../../components/pdf/ReportCardPDF';

const ReportCardsPage: React.FC = () => {
  const [studentId, setStudentId] = useState('');
  const [report, setReport] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchReport = async () => {
    if (!studentId) return toast.error('Please enter an admission number');
    setIsLoading(true);
    try {
      const res = await api.get(`/reports/${studentId}`);
      setReport(res.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Report not found');
      setReport(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Report Cards</h1>
          <p className="text-surface-500 mt-1">Generate and view terminal reports</p>
        </div>
      </div>

      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input 
              type="text" 
              placeholder="Enter Admission Number (e.g. STU123)..." 
              value={studentId} 
              onChange={(e) => setStudentId(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && fetchReport()}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30" 
            />
          </div>
          <Button onClick={fetchReport} isLoading={isLoading}>Search Report</Button>
        </div>
      </Card>

      {report ? (
        <Card className="max-w-4xl mx-auto shadow-xl border-surface-100 overflow-hidden print:shadow-none print:border-none">
          {/* Header */}
          <div className="bg-surface-50 p-6 border-b border-surface-100 flex flex-col md:flex-row justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center text-white text-2xl font-bold">EM</div>
              <div>
                <h2 className="text-xl font-bold text-surface-900 uppercase">Terminal Report</h2>
                <p className="text-sm text-surface-500 font-medium">{report.term} | {report.academicYear}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-bold text-surface-900">{report.student.name}</p>
                <p className="text-xs text-surface-400">{report.student.class} | {report.student.admissionNumber}</p>
              </div>
              <Avatar name={report.student.name} size="lg" />
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 divide-x divide-surface-100 bg-white border-b border-surface-100">
            <div className="p-4 text-center">
              <p className="text-[10px] text-surface-400 font-bold uppercase tracking-wider mb-1">Attendance</p>
              <p className="text-lg font-bold text-surface-900">{report.attendance}%</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[10px] text-surface-400 font-bold uppercase tracking-wider mb-1">Subjects</p>
              <p className="text-lg font-bold text-surface-900">{report.subjects.length}</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[10px] text-surface-400 font-bold uppercase tracking-wider mb-1">Average</p>
              <p className="text-lg font-bold text-primary-600">{report.overallAverage}%</p>
            </div>
          </div>

          {/* Table */}
          <div className="p-6">
            <table className="w-full">
              <thead>
                <tr className="text-left text-[11px] text-surface-400 font-bold uppercase tracking-wider border-b border-surface-100">
                  <th className="pb-3 px-2">Subject</th>
                  <th className="pb-3 px-2 text-center">Score</th>
                  <th className="pb-3 px-2 text-center">Grade</th>
                  <th className="pb-3 px-2">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-50">
                {report.subjects.map((sub: any, i: number) => (
                  <tr key={i} className="text-sm">
                    <td className="py-4 px-2 font-medium text-surface-800">{sub.subject}</td>
                    <td className="py-4 px-2 text-center font-bold text-surface-900">{sub.score}</td>
                    <td className="py-4 px-2 text-center">
                      <Badge variant={sub.score >= 80 ? 'success' : sub.score >= 50 ? 'primary' : 'danger'}>
                        {sub.grade}
                      </Badge>
                    </td>
                    <td className="py-4 px-2 text-surface-600">{sub.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer / Actions */}
          <div className="bg-surface-50 p-6 flex items-center justify-between print:hidden">
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" leftIcon={<Printer className="w-4 h-4" />} onClick={() => window.print()}>Print</Button>
              <PDFDownloadLink 
                document={<ReportCardPDF 
                  studentName={report.student.name}
                  admissionNumber={report.student.admissionNumber}
                  className={report.student.class}
                  academicYear={report.academicYear}
                  term={report.term}
                  grades={report.subjects.map((s: any) => ({ subject: s.subject, score: s.score, grade: s.grade, remarks: s.remarks }))}
                  overallAverage={report.overallAverage}
                  teacherRemarks={report.teacherRemarks}
                  principalRemarks={report.principalRemarks}
                  attendanceDays={report.attendance}
                  totalDays={100}
                />}
                fileName={`${report.student.name}_Report.pdf`}
              >
                {({ loading }) => (
                  <Button size="sm" variant="secondary" leftIcon={<Download className="w-4 h-4" />} isLoading={loading}>
                    Download PDF
                  </Button>
                )}
              </PDFDownloadLink>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" leftIcon={<Mail className="w-4 h-4" />}>Email Parent</Button>
              <Button size="sm" variant="ghost" leftIcon={<Share2 className="w-4 h-4" />}>Share</Button>
            </div>
          </div>
        </Card>
      ) : !isLoading && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-surface-100 flex items-center justify-center mb-4 text-surface-300">
            <FileText className="w-10 h-10" />
          </div>
          <h3 className="text-lg font-bold text-surface-900">No Report Selected</h3>
          <p className="text-surface-500 max-w-xs mt-1">Enter a student's admission number to view their terminal performance report.</p>
        </div>
      )}
    </div>
  );
};

export default ReportCardsPage;
