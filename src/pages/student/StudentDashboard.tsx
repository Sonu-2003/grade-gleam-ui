import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockTests, mockSubmissions } from '@/data/mockData';
import { Test, SubmissionStatus } from '@/types';
import { TestCard } from '@/components/TestCard';
import { EmptyState } from '@/components/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, CheckCircle2, Clock, AlertCircle, TrendingUp } from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  // Get tests assigned to this student's batch
  const assignedTests = useMemo(() => {
    return mockTests.filter(test => 
      test.assignedTo.includes(user?.batch || '')
    );
  }, [user?.batch]);

  // Get submission status for each test
  const getSubmissionStatus = (testId: string): SubmissionStatus => {
    const submission = mockSubmissions.find(
      s => s.testId === testId && s.studentId === user?.id
    );
    return submission?.status || 'not_submitted';
  };

  // Filter tests by status
  const filteredTests = useMemo(() => {
    if (activeTab === 'all') return assignedTests;
    return assignedTests.filter(test => getSubmissionStatus(test.id) === activeTab);
  }, [activeTab, assignedTests]);

  // Stats
  const stats = useMemo(() => {
    const total = assignedTests.length;
    const notSubmitted = assignedTests.filter(t => getSubmissionStatus(t.id) === 'not_submitted').length;
    const submitted = assignedTests.filter(t => getSubmissionStatus(t.id) === 'submitted').length;
    const evaluated = assignedTests.filter(t => getSubmissionStatus(t.id) === 'evaluated').length;
    
    // Count overdue
    const overdue = assignedTests.filter(t => {
      const status = getSubmissionStatus(t.id);
      return status === 'not_submitted' && new Date(t.deadline) < new Date();
    }).length;

    return { total, notSubmitted, submitted, evaluated, overdue };
  }, [assignedTests]);

  const handleTestClick = (test: Test) => {
    navigate(`/student/tests/${test.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[0] || 'Student'}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's an overview of your tests and performance.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Tests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.notSubmitted}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-info/10">
                <TrendingUp className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.submitted}</p>
                <p className="text-xs text-muted-foreground">Submitted</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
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
      </div>

      {/* Overdue Warning */}
      {stats.overdue > 0 && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <p className="text-sm text-destructive font-medium">
                You have {stats.overdue} overdue test{stats.overdue > 1 ? 's' : ''}. Please submit as soon as possible.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tests Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">My Tests</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All ({assignedTests.length})</TabsTrigger>
              <TabsTrigger value="not_submitted">Pending ({stats.notSubmitted})</TabsTrigger>
              <TabsTrigger value="submitted">Submitted ({stats.submitted})</TabsTrigger>
              <TabsTrigger value="evaluated">Evaluated ({stats.evaluated})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              {filteredTests.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTests.map((test) => (
                    <TestCard
                      key={test.id}
                      test={test}
                      status={getSubmissionStatus(test.id)}
                      onClick={() => handleTestClick(test)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No tests found"
                  description={
                    activeTab === 'all' 
                      ? "You don't have any tests assigned yet."
                      : `No tests with this status.`
                  }
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
