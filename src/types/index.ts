// User types
export type UserRole = 'student' | 'teacher' | 'institute_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  batch?: string; // For students
  instituteId?: string; // Organization they belong to
}

// Institute/Organization for SaaS multi-tenancy
export type SubscriptionPlan = 'starter' | 'professional' | 'enterprise';
export type SubscriptionStatus = 'trial' | 'active' | 'expired' | 'cancelled';

export interface Institute {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  logo?: string;
  website?: string;
  plan: SubscriptionPlan;
  subscriptionStatus: SubscriptionStatus;
  trialEndsAt?: string;
  createdAt: string;
  maxStudents: number;
  maxTeachers: number;
  currentStudents: number;
  currentTeachers: number;
}

// Test types
export type Board = 'IGCSE' | 'IB' | 'A-Levels' | 'CBSE' | 'ICSE' | 'State Board';

export type SubmissionStatus = 'not_submitted' | 'submitted' | 'evaluated';

export interface Test {
  id: string;
  subject: string;
  board: Board;
  year: string;
  grade: string;
  chapter: string;
  instructions: string;
  totalMarks: number;
  deadline: string;
  createdBy: string;
  createdAt: string;
  assignedTo: string[]; // Student IDs or batch names
  instituteId?: string;
}

export interface Submission {
  id: string;
  testId: string;
  studentId: string;
  studentName: string;
  status: SubmissionStatus;
  pdfUrl?: string;
  pdfName?: string;
  submittedAt?: string;
  marksObtained?: number;
  remarks?: string;
  evaluatedAt?: string;
  evaluatedBy?: string;
}

export interface ReportCard {
  id: string;
  studentId: string;
  testId: string;
  testName: string;
  subject: string;
  marksObtained: number;
  totalMarks: number;
  remarks: string;
  evaluatedAt: string;
}

// Batch for student grouping
export interface Batch {
  id: string;
  name: string;
  studentIds: string[];
  instituteId?: string;
}

// Pricing plan details
export interface PricingPlan {
  id: SubscriptionPlan;
  name: string;
  description: string;
  price: string;
  priceNote?: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

// Demo request
export interface DemoRequest {
  instituteName: string;
  contactName: string;
  email: string;
  phone?: string;
  studentCount: string;
  message?: string;
}

// Feature for landing page
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

// Testimonial
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  institute: string;
  content: string;
  avatar?: string;
}
