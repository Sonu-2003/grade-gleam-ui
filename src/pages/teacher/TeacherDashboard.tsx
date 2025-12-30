import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockTests, mockSubmissions, mockUsers, mockBatches } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Users, 
  ClipboardCheck, 
  PlusCircle, 
  Clock,
  CheckCircle2,
  TrendingUp,
  ChevronRight
} from 'lucide-react';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const teacherTests = mockTests.filter(t => t.createdBy === user?.id || true); // Show all for demo
    const totalTests = teacherTests.length;
    
    const submissions = mockSubmissions;
    const pendingEvaluation = submissions.filter(s => s.status === 'submitted').length;
    const evaluated = submissions.filter(s => s.status === 'evaluated').length;
    
    const students = mockUsers.filter(u => u.role === 'student').length;

    return { totalTests, pendingEvaluation, evaluated, students };
  }, [user?.id]);

  const recentSubmissions = useMemo(() => {
    return mockSubmissions
      .filter(s => s.status === 'submitted')
      .slice(0, 5)
      .map(s => {
        const test = mockTests.find(t => t.id === s.testId);
        return { ...s, test };
      });
  }, []);

  const recentTests = useMemo(() => {
    return mockTests
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome, {user?.name?.split(' ')[0] || 'Teacher'}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage tests, evaluate submissions, and track student progress.
          </p>
        </div>
        <Button 
          onClick={() => navigate('/teacher/create-test')}
          className="gradient-primary"
        >
          <PlusCircle className="h-4 w-4 mr-2" />
          Create New Test
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card card-interactive" onClick={() => navigate('/teacher/tests')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.totalTests}</p>
                <p className="text-xs text-muted-foreground">Total Tests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card card-interactive" onClick={() => navigate('/teacher/submissions')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.pendingEvaluation}</p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card card-interactive" onClick={() => navigate('/teacher/submissions')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.evaluated}</p>
                <p className="text-xs text-muted-foreground">Evaluated</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card card-interactive" onClick={() => navigate('/teacher/students')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-info/10">
                <Users className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.students}</p>
                <p className="text-xs text-muted-foreground">Students</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Submissions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">Pending Submissions</CardTitle>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/teacher/submissions')}
            >
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {recentSubmissions.length > 0 ? (
              <div className="space-y-3">
                {recentSubmissions.map((submission) => (
                  <div 
                    key={submission.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    onClick={() => navigate('/teacher/submissions')}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary">
                          {submission.studentName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{submission.studentName}</p>
                        <p className="text-xs text-muted-foreground">{submission.test?.subject}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(submission.submittedAt || '').toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <ClipboardCheck className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No pending submissions</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Tests */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">Recent Tests</CardTitle>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/teacher/tests')}
            >
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTests.map((test) => (
                <div 
                  key={test.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                  onClick={() => navigate('/teacher/tests')}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{test.subject}</p>
                    <p className="text-xs text-muted-foreground">{test.chapter}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-foreground">{test.totalMarks} marks</p>
                    <p className="text-xs text-muted-foreground">{test.board}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
