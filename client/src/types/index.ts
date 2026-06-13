// ============================================
// Core Types for School Management System
// ============================================

// --- Auth & Users ---
export type UserRole = 'admin' | 'teacher' | 'student' | 'parent' | 'accountant';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  isActive: boolean;
  twoFaEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  twoFaCode?: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
}

// --- Students ---
export type StudentStatus = 'active' | 'graduated' | 'transferred' | 'suspended' | 'expelled';
export type Gender = 'male' | 'female' | 'other';

export interface Student {
  id: string;
  userId: string;
  admissionNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  address: string;
  city: string;
  region: string;
  nationality: string;
  bloodGroup?: string;
  medicalConditions?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  admissionDate: string;
  currentClassId: string;
  currentClass?: SchoolClass;
  status: StudentStatus;
  avatarUrl?: string;
  guardians?: Guardian[];
  createdAt: string;
}

export interface Guardian {
  id: string;
  userId?: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  relationship: 'father' | 'mother' | 'guardian' | 'other';
  occupation?: string;
  isPrimary: boolean;
}

// --- Classes ---
export interface SchoolClass {
  id: string;
  name: string;
  gradeLevel: number;
  section: string;
  academicYear: string;
  classTeacherId?: string;
  classTeacher?: User;
  capacity: number;
  studentCount?: number;
}

// --- Attendance ---
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  student?: Student;
  classId: string;
  date: string;
  status: AttendanceStatus;
  period?: string;
  markedBy: string;
  notes?: string;
  createdAt: string;
}

// --- Subjects & Academics ---
export interface Subject {
  id: string;
  name: string;
  code: string;
  department?: string;
  creditHours: number;
}

export interface ClassSubject {
  id: string;
  classId: string;
  subjectId: string;
  teacherId: string;
  subject?: Subject;
  teacher?: User;
}

export type AssessmentType = 'homework' | 'quiz' | 'midterm' | 'final' | 'project' | 'classwork';

export interface Assessment {
  id: string;
  classSubjectId: string;
  title: string;
  type: AssessmentType;
  maxScore: number;
  weight: number;
  dueDate?: string;
  description?: string;
  createdBy: string;
  createdAt: string;
}

export interface Grade {
  id: string;
  assessmentId: string;
  studentId: string;
  student?: Student;
  score: number;
  remarks?: string;
  gradedBy: string;
  gradedAt: string;
}

export interface GradingScale {
  id: string;
  name: string;
  type: 'percentage' | 'gpa' | 'letter';
  ranges: GradeRange[];
  isDefault: boolean;
}

export interface GradeRange {
  min: number;
  max: number;
  grade: string;
  gpa: number;
  remark: string;
}

// --- Finance ---
export type PaymentMethod = 'cash' | 'momo' | 'bank_transfer' | 'cheque';
export type MomoProvider = 'mtn' | 'telecel' | 'airteltigo';

export interface FeeStructure {
  id: string;
  academicYear: string;
  term: 'first' | 'second' | 'third';
  classId: string;
  class?: SchoolClass;
  items: FeeItem[];
  totalAmount: number;
  dueDate: string;
}

export interface FeeItem {
  name: string;
  amount: number;
}

export interface Payment {
  id: string;
  studentId: string;
  student?: Student;
  feeStructureId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionRef?: string;
  momoProvider?: MomoProvider;
  momoNumber?: string;
  receiptNumber: string;
  paidBy: string;
  notes?: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paidAt: string;
}

// --- Timetable ---
export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';

export interface TimetableSlot {
  id: string;
  classId: string;
  subjectId: string;
  subject?: Subject;
  teacherId: string;
  teacher?: User;
  room: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  academicYear: string;
}

// --- Communication ---
export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  author?: User;
  targetRoles: UserRole[];
  targetClasses?: string[];
  isPinned: boolean;
  expiresAt?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  sender?: User;
  receiverId: string;
  receiver?: User;
  subject: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'attendance' | 'grade' | 'fee' | 'announcement' | 'message' | 'deadline';
  title: string;
  content: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

// --- API Response Types ---
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// --- Dashboard Stats ---
export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  attendanceRate: number;
  feeCollectionRate: number;
  totalRevenue: number;
  outstandingFees: number;
  recentEnrollments: number;
}

// --- Navigation ---
export interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: UserRole[];
  children?: NavItem[];
}
