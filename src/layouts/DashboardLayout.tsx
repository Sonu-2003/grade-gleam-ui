import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { TopNavigation } from '@/components/TopNavigation';

interface DashboardLayoutProps {
  requiredRole?: 'student' | 'teacher' | 'institute_admin';
}

export function DashboardLayout({ requiredRole }: DashboardLayoutProps) {
  const { user, isAuthenticated } = useAuth();

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Redirect if wrong role
  if (requiredRole && user?.role !== requiredRole) {
    const redirectPath = user?.role === 'institute_admin' 
      ? '/admin/dashboard' 
      : user?.role === 'teacher' 
        ? '/teacher/dashboard' 
        : '/student/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col w-full">
      <TopNavigation />
      
      <main className="flex-1 overflow-auto">
        <div className="page-container animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
