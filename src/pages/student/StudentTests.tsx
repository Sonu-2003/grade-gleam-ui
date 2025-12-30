import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockTests, mockSubmissions } from '@/data/mockData';
import { SubmissionStatus } from '@/types';
import { TestCard } from '@/components/TestCard';
import { EmptyState } from '@/components/EmptyState';

export default function StudentTests() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const assignedTests = useMemo(() => {
    return mockTests.filter(test => 
      test.assignedTo.includes(user?.batch || '')
    );
  }, [user?.batch]);

  const getSubmissionStatus = (testId: string): SubmissionStatus => {
    const submission = mockSubmissions.find(
      s => s.testId === testId && s.studentId === user?.id
    );
    return submission?.status || 'not_submitted';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Tests</h1>
        <p className="text-muted-foreground mt-1">
          View and submit your assigned tests.
        </p>
      </div>

      {assignedTests.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assignedTests.map((test) => (
            <TestCard
              key={test.id}
              test={test}
              status={getSubmissionStatus(test.id)}
              onClick={() => navigate(`/student/tests/${test.id}`)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No tests assigned"
          description="You don't have any tests assigned yet. Check back later."
        />
      )}
    </div>
  );
}
