import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/layouts/DashboardLayout";

// Public Pages
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import RequestDemo from "@/pages/RequestDemo";
import PricingPage from "@/pages/PricingPage";
import NotFound from "@/pages/NotFound";

// Student Pages
import StudentDashboard from "@/pages/student/StudentDashboard";
import StudentTests from "@/pages/student/StudentTests";
import TestDetails from "@/pages/student/TestDetails";
import StudentReports from "@/pages/student/StudentReports";
import StudentNotificationSettings from "@/pages/student/NotificationSettings";

// Teacher Pages
import TeacherDashboard from "@/pages/teacher/TeacherDashboard";
import ManageTests from "@/pages/teacher/ManageTests";
import CreateTest from "@/pages/teacher/CreateTest";
import Submissions from "@/pages/teacher/Submissions";
import Students from "@/pages/teacher/Students";
import TeacherNotificationSettings from "@/pages/teacher/NotificationSettings";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminTeachers from "@/pages/admin/AdminTeachers";
import AdminStudents from "@/pages/admin/AdminStudents";
import AdminTests from "@/pages/admin/AdminTests";
import InstituteSettings from "@/pages/admin/InstituteSettings";
import AdminNotificationSettings from "@/pages/admin/NotificationSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/request-demo" element={<RequestDemo />} />
            <Route path="/pricing" element={<PricingPage />} />

            {/* Student Routes */}
            <Route path="/student" element={<DashboardLayout requiredRole="student" />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="tests" element={<StudentTests />} />
              <Route path="tests/:testId" element={<TestDetails />} />
              <Route path="reports" element={<StudentReports />} />
              <Route path="notifications" element={<StudentNotificationSettings />} />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher" element={<DashboardLayout requiredRole="teacher" />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="tests" element={<ManageTests />} />
              <Route path="create-test" element={<CreateTest />} />
              <Route path="submissions" element={<Submissions />} />
              <Route path="students" element={<Students />} />
              <Route path="notifications" element={<TeacherNotificationSettings />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<DashboardLayout requiredRole="institute_admin" />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="teachers" element={<AdminTeachers />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="tests" element={<AdminTests />} />
              <Route path="settings" element={<InstituteSettings />} />
              <Route path="notifications" element={<AdminNotificationSettings />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
