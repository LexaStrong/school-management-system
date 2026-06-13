import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MainLayout, AuthLayout } from './components/layout/MainLayout';

// Lazy load pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const StudentDirectory = lazy(() => import('./pages/students/StudentDirectory'));
const AttendancePage = lazy(() => import('./pages/students/AttendancePage'));
const EnrollmentPage = lazy(() => import('./pages/students/EnrollmentPage'));
const StudentProfile = lazy(() => import('./pages/students/StudentProfile'));
const SubjectsPage = lazy(() => import('./pages/academics/SubjectsPage'));
const GradebookPage = lazy(() => import('./pages/academics/GradebookPage'));
const ReportCardsPage = lazy(() => import('./pages/academics/ReportCardsPage'));
const PaymentsPage = lazy(() => import('./pages/finance/PaymentsPage'));
const FeeStructuresPage = lazy(() => import('./pages/finance/FeeStructuresPage'));
const ExpensesPage = lazy(() => import('./pages/finance/ExpensesPage'));
const ReceiptsPage = lazy(() => import('./pages/finance/ReceiptsPage'));
const TimetablePage = lazy(() => import('./pages/timetable/TimetablePage'));
const TeacherDirectory = lazy(() => import('./pages/teachers/TeacherDirectory'));
const AnnouncementsPage = lazy(() => import('./pages/communication/AnnouncementsPage'));
const MessagesPage = lazy(() => import('./pages/communication/MessagesPage'));
const AssessmentsPage = lazy(() => import('./pages/academics/AssessmentsPage'));
const StudentGradesPage = lazy(() => import('./pages/student/StudentGradesPage'));
const StudentAttendancePage = lazy(() => import('./pages/student/StudentAttendancePage'));
const MyChildrenPage = lazy(() => import('./pages/parent/MyChildrenPage'));
const AnalyticsPage = lazy(() => import('./pages/admin/AnalyticsPage'));
const UsersPage = lazy(() => import('./pages/admin/UsersPage'));
const SettingsPage = lazy(() => import('./pages/admin/SettingsPage'));
const InventoryPage = lazy(() => import('./pages/inventory/InventoryPage'));
const TransportPage = lazy(() => import('./pages/operations/TransportPage'));
const HostelsPage = lazy(() => import('./pages/operations/HostelsPage'));

// Loading fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      <p className="text-sm text-surface-400 font-medium">Loading...</p>
    </div>
  </div>
);

// Placeholder page for routes not yet built
const ComingSoon: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center page-enter">
    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center mb-6">
      <svg className="w-10 h-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    </div>
    <h2 className="text-2xl font-bold font-display text-surface-900 mb-2">{title}</h2>
    <p className="text-surface-500 max-w-md">This module is under development. Check back soon for updates!</p>
    <div className="mt-6 flex items-center gap-2">
      <span className="w-2 h-2 bg-warning-500 rounded-full animate-pulse" />
      <span className="text-sm text-warning-600 font-medium">In Progress</span>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#1e293b',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
            fontSize: '14px',
            fontWeight: 500,
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>
 
          {/* App routes (protected) */}
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
 
            {/* Students */}
            <Route path="/students" element={<StudentDirectory />} />
            <Route path="/students/enroll" element={<EnrollmentPage />} />
            <Route path="/students/attendance" element={<AttendancePage />} />
            <Route path="/students/:id" element={<StudentProfile />} />
 
            {/* Academics */}
            <Route path="/academics/subjects" element={<SubjectsPage />} />
            <Route path="/academics/gradebook" element={<GradebookPage />} />
            <Route path="/academics/reports" element={<ReportCardsPage />} />
            <Route path="/academics/assessments" element={<AssessmentsPage />} />
 
            {/* Teachers */}
            <Route path="/teachers" element={<TeacherDirectory />} />
 
            {/* Timetable */}
            <Route path="/timetable" element={<TimetablePage />} />
 
            {/* Finance */}
            <Route path="/finance/fees" element={<FeeStructuresPage />} />
            <Route path="/finance/payments" element={<PaymentsPage />} />
            <Route path="/finance/expenses" element={<ExpensesPage />} />
            <Route path="/finance/receipts" element={<ReceiptsPage />} />
 
            {/* Communication */}
            <Route path="/communication/announcements" element={<AnnouncementsPage />} />
            <Route path="/communication/messages" element={<MessagesPage />} />
 
            {/* Parent portal */}
            <Route path="/parent/children" element={<MyChildrenPage />} />

            {/* Student portal */}
            <Route path="/student/grades" element={<StudentGradesPage />} />
            <Route path="/student/attendance" element={<StudentAttendancePage />} />
 
            {/* Analytics & Settings */}
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/operations/transport" element={<TransportPage />} />
            <Route path="/operations/hostels" element={<HostelsPage />} />
          </Route>
 
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
