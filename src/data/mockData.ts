import { User, Test, Submission, ReportCard, Batch, Board } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'student-1',
    name: 'Alex Johnson',
    email: 'alex.johnson@student.edu',
    role: 'student',
    batch: 'Grade 10 - A',
  },
  {
    id: 'student-2',
    name: 'Emma Williams',
    email: 'emma.williams@student.edu',
    role: 'student',
    batch: 'Grade 10 - A',
  },
  {
    id: 'student-3',
    name: 'Michael Chen',
    email: 'michael.chen@student.edu',
    role: 'student',
    batch: 'Grade 10 - B',
  },
  {
    id: 'student-4',
    name: 'Sarah Davis',
    email: 'sarah.davis@student.edu',
    role: 'student',
    batch: 'Grade 11 - A',
  },
  {
    id: 'teacher-1',
    name: 'Dr. Robert Smith',
    email: 'robert.smith@institute.edu',
    role: 'teacher',
  },
  {
    id: 'teacher-2',
    name: 'Prof. Lisa Anderson',
    email: 'lisa.anderson@institute.edu',
    role: 'teacher',
  },
];

// Mock Tests
export const mockTests: Test[] = [
  {
    id: 'test-1',
    subject: 'Mathematics',
    board: 'IGCSE',
    year: '2024',
    grade: 'Grade 10',
    chapter: 'Quadratic Equations',
    instructions: 'Answer all questions. Show your working clearly. Use of calculator is permitted.',
    totalMarks: 50,
    deadline: '2024-12-30T23:59:59',
    createdBy: 'teacher-1',
    createdAt: '2024-12-20T10:00:00',
    assignedTo: ['Grade 10 - A', 'Grade 10 - B'],
  },
  {
    id: 'test-2',
    subject: 'Physics',
    board: 'A-Levels',
    year: '2024',
    grade: 'Grade 11',
    chapter: 'Mechanics - Forces & Motion',
    instructions: 'Attempt all questions. Draw diagrams where necessary. Take g = 9.8 m/s².',
    totalMarks: 60,
    deadline: '2025-01-05T23:59:59',
    createdBy: 'teacher-1',
    createdAt: '2024-12-22T14:00:00',
    assignedTo: ['Grade 11 - A'],
  },
  {
    id: 'test-3',
    subject: 'Chemistry',
    board: 'IB',
    year: '2024',
    grade: 'Grade 10',
    chapter: 'Organic Chemistry - Alkanes',
    instructions: 'Write balanced equations. Show mechanisms where required.',
    totalMarks: 40,
    deadline: '2025-01-10T23:59:59',
    createdBy: 'teacher-2',
    createdAt: '2024-12-25T09:00:00',
    assignedTo: ['Grade 10 - A'],
  },
  {
    id: 'test-4',
    subject: 'Biology',
    board: 'CBSE',
    year: '2024',
    grade: 'Grade 10',
    chapter: 'Cell Biology',
    instructions: 'Label all diagrams clearly. Answer in points where possible.',
    totalMarks: 35,
    deadline: '2024-12-25T23:59:59',
    createdBy: 'teacher-2',
    createdAt: '2024-12-18T11:00:00',
    assignedTo: ['Grade 10 - A', 'Grade 10 - B'],
  },
  {
    id: 'test-5',
    subject: 'English Literature',
    board: 'IGCSE',
    year: '2024',
    grade: 'Grade 10',
    chapter: 'Poetry Analysis - Romantic Era',
    instructions: 'Analyze the given poems with proper literary devices. Write in essay format.',
    totalMarks: 45,
    deadline: '2025-01-15T23:59:59',
    createdBy: 'teacher-1',
    createdAt: '2024-12-28T08:00:00',
    assignedTo: ['Grade 10 - A'],
  },
];

// Mock Submissions
export const mockSubmissions: Submission[] = [
  {
    id: 'sub-1',
    testId: 'test-1',
    studentId: 'student-1',
    studentName: 'Alex Johnson',
    status: 'evaluated',
    pdfUrl: '/mock-submissions/alex-math.pdf',
    pdfName: 'quadratic_equations_alex.pdf',
    submittedAt: '2024-12-28T14:30:00',
    marksObtained: 42,
    remarks: 'Excellent work! Clear presentation and correct methodology. Minor calculation error in Q5.',
    evaluatedAt: '2024-12-29T10:00:00',
    evaluatedBy: 'teacher-1',
  },
  {
    id: 'sub-2',
    testId: 'test-1',
    studentId: 'student-2',
    studentName: 'Emma Williams',
    status: 'submitted',
    pdfUrl: '/mock-submissions/emma-math.pdf',
    pdfName: 'math_test_emma.pdf',
    submittedAt: '2024-12-29T16:45:00',
  },
  {
    id: 'sub-3',
    testId: 'test-1',
    studentId: 'student-3',
    studentName: 'Michael Chen',
    status: 'not_submitted',
  },
  {
    id: 'sub-4',
    testId: 'test-4',
    studentId: 'student-1',
    studentName: 'Alex Johnson',
    status: 'evaluated',
    pdfUrl: '/mock-submissions/alex-bio.pdf',
    pdfName: 'cell_biology_alex.pdf',
    submittedAt: '2024-12-24T10:00:00',
    marksObtained: 30,
    remarks: 'Good understanding of concepts. Diagrams could be more detailed.',
    evaluatedAt: '2024-12-25T15:00:00',
    evaluatedBy: 'teacher-2',
  },
  {
    id: 'sub-5',
    testId: 'test-4',
    studentId: 'student-2',
    studentName: 'Emma Williams',
    status: 'evaluated',
    pdfUrl: '/mock-submissions/emma-bio.pdf',
    pdfName: 'biology_emma.pdf',
    submittedAt: '2024-12-23T20:00:00',
    marksObtained: 33,
    remarks: 'Excellent diagrams and thorough explanations. Keep it up!',
    evaluatedAt: '2024-12-25T16:00:00',
    evaluatedBy: 'teacher-2',
  },
  {
    id: 'sub-6',
    testId: 'test-2',
    studentId: 'student-4',
    studentName: 'Sarah Davis',
    status: 'submitted',
    pdfUrl: '/mock-submissions/sarah-physics.pdf',
    pdfName: 'mechanics_sarah.pdf',
    submittedAt: '2025-01-02T11:30:00',
  },
];

// Mock Report Cards (derived from evaluated submissions)
export const mockReportCards: ReportCard[] = [
  {
    id: 'report-1',
    studentId: 'student-1',
    testId: 'test-1',
    testName: 'Quadratic Equations',
    subject: 'Mathematics',
    marksObtained: 42,
    totalMarks: 50,
    remarks: 'Excellent work! Clear presentation and correct methodology. Minor calculation error in Q5.',
    evaluatedAt: '2024-12-29T10:00:00',
  },
  {
    id: 'report-2',
    studentId: 'student-1',
    testId: 'test-4',
    testName: 'Cell Biology',
    subject: 'Biology',
    marksObtained: 30,
    totalMarks: 35,
    remarks: 'Good understanding of concepts. Diagrams could be more detailed.',
    evaluatedAt: '2024-12-25T15:00:00',
  },
  {
    id: 'report-3',
    studentId: 'student-2',
    testId: 'test-4',
    testName: 'Cell Biology',
    subject: 'Biology',
    marksObtained: 33,
    totalMarks: 35,
    remarks: 'Excellent diagrams and thorough explanations. Keep it up!',
    evaluatedAt: '2024-12-25T16:00:00',
  },
];

// Mock Batches
export const mockBatches: Batch[] = [
  {
    id: 'batch-1',
    name: 'Grade 10 - A',
    studentIds: ['student-1', 'student-2'],
  },
  {
    id: 'batch-2',
    name: 'Grade 10 - B',
    studentIds: ['student-3'],
  },
  {
    id: 'batch-3',
    name: 'Grade 11 - A',
    studentIds: ['student-4'],
  },
];

// Available boards for dropdown
export const availableBoards: Board[] = ['IGCSE', 'IB', 'A-Levels', 'CBSE', 'ICSE', 'State Board'];

// Available subjects
export const availableSubjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English Literature',
  'English Language',
  'History',
  'Geography',
  'Computer Science',
  'Economics',
  'Business Studies',
];

// Available grades
export const availableGrades = [
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
];
