import { User, Test, Submission, ReportCard, Batch, Board, Institute, PricingPlan, Testimonial } from '@/types';

// Mock Institute (current organization)
export const mockInstitute: Institute = {
  id: 'inst-1',
  name: 'Springfield Academy',
  email: 'admin@springfield.edu',
  phone: '+1 (555) 123-4567',
  address: '123 Education Lane, Springfield, IL 62701',
  website: 'https://springfield.edu',
  plan: 'professional',
  subscriptionStatus: 'active',
  createdAt: '2024-01-15T10:00:00',
  maxStudents: 500,
  maxTeachers: 50,
  currentStudents: 127,
  currentTeachers: 12,
};

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'student-1',
    name: 'Alex Johnson',
    email: 'alex.johnson@student.edu',
    role: 'student',
    batch: 'Grade 10 - A',
    instituteId: 'inst-1',
  },
  {
    id: 'student-2',
    name: 'Emma Williams',
    email: 'emma.williams@student.edu',
    role: 'student',
    batch: 'Grade 10 - A',
    instituteId: 'inst-1',
  },
  {
    id: 'student-3',
    name: 'Michael Chen',
    email: 'michael.chen@student.edu',
    role: 'student',
    batch: 'Grade 10 - B',
    instituteId: 'inst-1',
  },
  {
    id: 'student-4',
    name: 'Sarah Davis',
    email: 'sarah.davis@student.edu',
    role: 'student',
    batch: 'Grade 11 - A',
    instituteId: 'inst-1',
  },
  {
    id: 'teacher-1',
    name: 'Dr. Robert Smith',
    email: 'robert.smith@institute.edu',
    role: 'teacher',
    instituteId: 'inst-1',
  },
  {
    id: 'teacher-2',
    name: 'Prof. Lisa Anderson',
    email: 'lisa.anderson@institute.edu',
    role: 'teacher',
    instituteId: 'inst-1',
  },
  {
    id: 'admin-1',
    name: 'John Administrator',
    email: 'admin@springfield.edu',
    role: 'institute_admin',
    instituteId: 'inst-1',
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
    instituteId: 'inst-1',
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
    instituteId: 'inst-1',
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
    instituteId: 'inst-1',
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
    instituteId: 'inst-1',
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
    instituteId: 'inst-1',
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
    instituteId: 'inst-1',
  },
  {
    id: 'batch-2',
    name: 'Grade 10 - B',
    studentIds: ['student-3'],
    instituteId: 'inst-1',
  },
  {
    id: 'batch-3',
    name: 'Grade 11 - A',
    studentIds: ['student-4'],
    instituteId: 'inst-1',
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

// Pricing Plans
export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for small coaching centers',
    price: '$25',
    priceNote: '/month',
    features: [
      'Up to 100 students',
      'Up to 10 teachers',
      'Unlimited tests',
      'PDF submission & evaluation',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Get Started',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Ideal for growing institutes',
    price: '$60',
    priceNote: '/month',
    features: [
      'Up to 500 students',
      'Up to 25 teachers',
      'Unlimited tests',
      'PDF submission & evaluation',
      'Advanced analytics & reports',
      'Batch management',
      'Priority email support',
      'Custom branding',
    ],
    highlighted: true,
    cta: 'Get Started',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large educational institutions',
    price: 'Custom',
    features: [
      'Unlimited students',
      'Unlimited teachers',
      'Unlimited tests',
      'PDF submission & evaluation',
      'Enterprise analytics',
      'Advanced batch management',
      'Dedicated support manager',
      'Custom integrations',
      'White-label solution',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
  },
];

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Dr. Priya Sharma',
    role: 'Principal',
    institute: 'Delhi International School',
    content: 'Skilletric has revolutionized our examination process. We\'ve reduced administrative overhead by 70% and can now focus more on teaching quality.',
    avatar: 'PS',
  },
  {
    id: '2',
    name: 'Michael Roberts',
    role: 'Director of Operations',
    institute: 'Cambridge Prep Academy',
    content: 'The platform is incredibly intuitive. Our teachers adopted it within days, and parents love the transparent reporting system.',
    avatar: 'MR',
  },
  {
    id: '3',
    name: 'Sarah Chen',
    role: 'Head of Academics',
    institute: 'Singapore Learning Hub',
    content: 'Managing 500+ students across multiple boards was a nightmare. Skilletric made it seamless. The batch management feature is a game-changer.',
    avatar: 'SC',
  },
];

// Landing page features
export const landingFeatures = [
  {
    icon: 'FileText',
    title: 'Digital Test Creation',
    description: 'Create tests for any board - IGCSE, IB, A-Levels, CBSE, and more. Assign to batches or individual students.',
  },
  {
    icon: 'Upload',
    title: 'PDF Submissions',
    description: 'Students upload answer sheets as PDFs. No more collecting physical papers or managing couriers.',
  },
  {
    icon: 'CheckCircle',
    title: 'Easy Evaluation',
    description: 'Teachers evaluate submissions online. Add marks, detailed remarks, and instant feedback.',
  },
  {
    icon: 'BarChart3',
    title: 'Comprehensive Reports',
    description: 'Auto-generated report cards. Track student performance across tests and subjects.',
  },
  {
    icon: 'Users',
    title: 'Batch Management',
    description: 'Organize students into batches by grade, section, or custom groups. Assign tests to entire batches.',
  },
  {
    icon: 'Shield',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security. Your data is encrypted and backed up. 99.9% uptime guarantee.',
  },
];

// Stats for landing page
export const landingStats = [
  { value: '500+', label: 'Institutes' },
  { value: '50,000+', label: 'Students' },
  { value: '1M+', label: 'Tests Conducted' },
  { value: '99.9%', label: 'Uptime' },
];
