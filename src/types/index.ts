// User types
export type UserRole = 'student' | 'teacher';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  batch?: string; // For students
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
}
