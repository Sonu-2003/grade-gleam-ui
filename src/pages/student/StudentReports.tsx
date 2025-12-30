import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockReportCards, mockTests } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { EmptyState } from '@/components/EmptyState';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Award, BookOpen } from 'lucide-react';

export default function StudentReports() {
  const { user } = useAuth();

  const reports = useMemo(() => {
    return mockReportCards.filter(r => r.studentId === user?.id);
  }, [user?.id]);

  const stats = useMemo(() => {
    if (reports.length === 0) return null;

    const totalMarks = reports.reduce((sum, r) => sum + r.marksObtained, 0);
    const totalPossible = reports.reduce((sum, r) => sum + r.totalMarks, 0);
    const avgPercentage = Math.round((totalMarks / totalPossible) * 100);

    const bestTest = reports.reduce((best, current) => {
      const currentPerc = (current.marksObtained / current.totalMarks) * 100;
      const bestPerc = (best.marksObtained / best.totalMarks) * 100;
      return currentPerc > bestPerc ? current : best;
    }, reports[0]);

    return {
      testsCompleted: reports.length,
      avgPercentage,
      totalMarks,
      totalPossible,
      bestTest,
    };
  }, [reports]);

  const getPercentage = (obtained: number, total: number) => {
    return Math.round((obtained / total) * 100);
  };

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-success';
    if (percentage >= 75) return 'text-info';
    if (percentage >= 60) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Report Card</h1>
        <p className="text-muted-foreground mt-1">
          Track your performance across all evaluated tests.
        </p>
      </div>

      {reports.length > 0 && stats ? (
        <>
          {/* Stats Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.testsCompleted}</p>
                    <p className="text-sm text-muted-foreground">Tests Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-success/10">
                    <TrendingUp className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.avgPercentage}%</p>
                    <p className="text-sm text-muted-foreground">Average Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-warning/10">
                    <Award className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {getPercentage(stats.bestTest.marksObtained, stats.bestTest.totalMarks)}%
                    </p>
                    <p className="text-sm text-muted-foreground">Best Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test Name</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead className="text-center">Marks</TableHead>
                      <TableHead className="text-center">Percentage</TableHead>
                      <TableHead className="hidden md:table-cell">Remarks</TableHead>
                      <TableHead className="text-right">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => {
                      const percentage = getPercentage(report.marksObtained, report.totalMarks);
                      return (
                        <TableRow key={report.id}>
                          <TableCell className="font-medium">{report.testName}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{report.subject}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            {report.marksObtained} / {report.totalMarks}
                          </TableCell>
                          <TableCell className="text-center">
                            <span className={`font-semibold ${getGradeColor(percentage)}`}>
                              {percentage}%
                            </span>
                          </TableCell>
                          <TableCell className="hidden md:table-cell max-w-xs truncate text-muted-foreground">
                            {report.remarks}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {new Date(report.evaluatedAt).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <EmptyState
          title="No reports yet"
          description="Your performance reports will appear here once your tests are evaluated."
        />
      )}
    </div>
  );
}
