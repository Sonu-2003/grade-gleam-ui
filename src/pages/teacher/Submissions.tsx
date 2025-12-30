import { useState, useMemo } from 'react';
import { mockTests, mockSubmissions } from '@/data/mockData';
import { Submission, SubmissionStatus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/StatusBadge';
import { EmptyState } from '@/components/EmptyState';
import { useToast } from '@/hooks/use-toast';
import { Download, Eye, CheckCircle, FileText } from 'lucide-react';

export default function Submissions() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [evaluateModal, setEvaluateModal] = useState<Submission | null>(null);
  const [marks, setMarks] = useState('');
  const [remarks, setRemarks] = useState('');
  const [submissions, setSubmissions] = useState(mockSubmissions);

  const filteredSubmissions = useMemo(() => {
    if (activeTab === 'all') return submissions;
    return submissions.filter(s => s.status === activeTab);
  }, [activeTab, submissions]);

  const stats = useMemo(() => ({
    all: submissions.length,
    not_submitted: submissions.filter(s => s.status === 'not_submitted').length,
    submitted: submissions.filter(s => s.status === 'submitted').length,
    evaluated: submissions.filter(s => s.status === 'evaluated').length,
  }), [submissions]);

  const getTest = (testId: string) => mockTests.find(t => t.id === testId);

  const handleEvaluate = (submission: Submission) => {
    const test = getTest(submission.testId);
    setEvaluateModal(submission);
    setMarks(submission.marksObtained?.toString() || '');
    setRemarks(submission.remarks || '');
  };

  const submitEvaluation = () => {
    if (!evaluateModal) return;

    const test = getTest(evaluateModal.testId);
    const marksNum = parseInt(marks);

    if (isNaN(marksNum) || marksNum < 0 || (test && marksNum > test.totalMarks)) {
      toast({
        title: 'Invalid Marks',
        description: `Please enter marks between 0 and ${test?.totalMarks || 100}`,
        variant: 'destructive',
      });
      return;
    }

    // Update submission
    setSubmissions(prev => prev.map(s => 
      s.id === evaluateModal.id 
        ? { ...s, status: 'evaluated' as SubmissionStatus, marksObtained: marksNum, remarks, evaluatedAt: new Date().toISOString() }
        : s
    ));

    toast({
      title: 'Evaluation Saved',
      description: `${evaluateModal.studentName}'s submission has been evaluated.`,
    });

    setEvaluateModal(null);
    setMarks('');
    setRemarks('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Submissions</h1>
        <p className="text-muted-foreground mt-1">
          Review and evaluate student submissions.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">All Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All ({stats.all})</TabsTrigger>
              <TabsTrigger value="submitted">Pending ({stats.submitted})</TabsTrigger>
              <TabsTrigger value="evaluated">Evaluated ({stats.evaluated})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              {filteredSubmissions.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Test</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                        <TableHead className="text-center">Marks</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSubmissions.map((submission) => {
                        const test = getTest(submission.testId);
                        return (
                          <TableRow key={submission.id}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                  <span className="text-xs font-medium text-primary">
                                    {submission.studentName.charAt(0)}
                                  </span>
                                </div>
                                <span className="font-medium">{submission.studentName}</span>
                              </div>
                            </TableCell>
                            <TableCell className="max-w-xs truncate text-muted-foreground">
                              {test?.chapter}
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">{test?.subject}</Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {submission.submittedAt 
                                ? new Date(submission.submittedAt).toLocaleString()
                                : '-'
                              }
                            </TableCell>
                            <TableCell className="text-center">
                              <StatusBadge status={submission.status} />
                            </TableCell>
                            <TableCell className="text-center">
                              {submission.status === 'evaluated' ? (
                                <span className="font-medium">
                                  {submission.marksObtained} / {test?.totalMarks}
                                </span>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                {submission.pdfUrl && (
                                  <Button variant="ghost" size="icon" title="Download PDF">
                                    <Download className="h-4 w-4" />
                                  </Button>
                                )}
                                {submission.status === 'submitted' && (
                                  <Button 
                                    size="sm"
                                    onClick={() => handleEvaluate(submission)}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Evaluate
                                  </Button>
                                )}
                                {submission.status === 'evaluated' && (
                                  <Button 
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleEvaluate(submission)}
                                  >
                                    <Eye className="h-4 w-4 mr-1" />
                                    View
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <EmptyState
                  icon={FileText}
                  title="No submissions"
                  description={
                    activeTab === 'all' 
                      ? "No submissions yet."
                      : `No ${activeTab.replace('_', ' ')} submissions.`
                  }
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Evaluation Modal */}
      <Dialog open={!!evaluateModal} onOpenChange={(open) => !open && setEvaluateModal(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Evaluate Submission</DialogTitle>
            <DialogDescription>
              {evaluateModal?.studentName} - {getTest(evaluateModal?.testId || '')?.subject}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {evaluateModal?.pdfName && (
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{evaluateModal.pdfName}</p>
                  <p className="text-xs text-muted-foreground">
                    Submitted {new Date(evaluateModal.submittedAt || '').toLocaleString()}
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="marks">
                Marks (out of {getTest(evaluateModal?.testId || '')?.totalMarks || 100})
              </Label>
              <Input
                id="marks"
                type="number"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                placeholder="Enter marks"
                min="0"
                max={getTest(evaluateModal?.testId || '')?.totalMarks || 100}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter feedback for the student..."
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEvaluateModal(null)}>
              Cancel
            </Button>
            <Button onClick={submitEvaluation} className="gradient-primary">
              <CheckCircle className="h-4 w-4 mr-2" />
              Save Evaluation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
