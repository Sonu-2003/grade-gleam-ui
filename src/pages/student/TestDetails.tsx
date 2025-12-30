import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockTests, mockSubmissions } from '@/data/mockData';
import { Submission } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/StatusBadge';
import { EmptyState } from '@/components/EmptyState';
import { useToast } from '@/hooks/use-toast';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  GraduationCap, 
  BookOpen, 
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TestDetails() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<Submission | null>(() => {
    return mockSubmissions.find(
      s => s.testId === testId && s.studentId === user?.id
    ) || null;
  });

  const test = useMemo(() => {
    return mockTests.find(t => t.id === testId);
  }, [testId]);

  if (!test) {
    return (
      <EmptyState
        title="Test not found"
        description="The test you're looking for doesn't exist or has been removed."
        action={
          <Button onClick={() => navigate('/student/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        }
        variant="error"
      />
    );
  }

  const deadlineDate = new Date(test.deadline);
  const isOverdue = deadlineDate < new Date();
  const canSubmit = !submission || submission.status === 'not_submitted';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (file.type !== 'application/pdf') {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a PDF file only.',
        variant: 'destructive',
      });
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: 'File too large',
        description: 'Maximum file size is 10MB.',
        variant: 'destructive',
      });
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      toast({
        title: 'No file selected',
        description: 'Please upload your answer sheet PDF.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Update local state to show submission
    setSubmission({
      id: `sub-new-${Date.now()}`,
      testId: test.id,
      studentId: user?.id || '',
      studentName: user?.name || '',
      status: 'submitted',
      pdfUrl: URL.createObjectURL(selectedFile),
      pdfName: selectedFile.name,
      submittedAt: new Date().toISOString(),
    });

    setSelectedFile(null);
    setIsSubmitting(false);

    toast({
      title: 'Submitted successfully!',
      description: 'Your answer sheet has been uploaded.',
    });
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back button */}
      <Button 
        variant="ghost" 
        onClick={() => navigate(-1)}
        className="text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      {/* Test Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{test.board}</Badge>
            <Badge variant="outline">{test.grade}</Badge>
          </div>
          <h1 className="text-2xl font-bold text-foreground">{test.subject}</h1>
          <p className="text-muted-foreground mt-1">{test.chapter}</p>
        </div>
        <StatusBadge status={submission?.status || 'not_submitted'} />
      </div>

      {/* Test Info Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Marks</p>
              <p className="font-semibold text-foreground">{test.totalMarks}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-info/10">
              <BookOpen className="h-5 w-5 text-info" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Year</p>
              <p className="font-semibold text-foreground">{test.year}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className={cn(
              "p-2 rounded-lg",
              isOverdue ? "bg-destructive/10" : "bg-warning/10"
            )}>
              <Calendar className={cn(
                "h-5 w-5",
                isOverdue ? "text-destructive" : "text-warning"
              )} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Deadline</p>
              <p className={cn(
                "font-semibold",
                isOverdue ? "text-destructive" : "text-foreground"
              )}>
                {deadlineDate.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-muted">
              <Clock className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="font-semibold text-foreground">
                {deadlineDate.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit'
                })}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground whitespace-pre-line">{test.instructions}</p>
        </CardContent>
      </Card>

      {/* Submission Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Submission</CardTitle>
          <CardDescription>
            {canSubmit 
              ? 'Upload your answer sheet as a PDF file (max 10MB)'
              : 'Your submission has been recorded'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {canSubmit ? (
            <div className="space-y-4">
              {/* File Upload Area */}
              <div
                className={cn(
                  "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                  selectedFile 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-primary/50"
                )}
              >
                {selectedFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText className="h-8 w-8 text-primary" />
                    <div className="text-left">
                      <p className="font-medium text-foreground">{selectedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={removeFile}
                      className="ml-2"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="font-medium text-foreground">Click to upload PDF</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      or drag and drop (PDF only, max 10MB)
                    </p>
                  </label>
                )}
              </div>

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                disabled={!selectedFile || isSubmitting}
                className="w-full gradient-primary"
              >
                {isSubmitting ? (
                  'Uploading...'
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Submit Answer Sheet
                  </>
                )}
              </Button>

              {isOverdue && (
                <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  This test is overdue. Your submission may be marked late.
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Submitted File Info */}
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <FileText className="h-8 w-8 text-primary" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{submission?.pdfName}</p>
                  <p className="text-sm text-muted-foreground">
                    Submitted on {new Date(submission?.submittedAt || '').toLocaleString()}
                  </p>
                </div>
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>

              {/* Evaluation Results */}
              {submission?.status === 'evaluated' && (
                <div className="p-4 border border-border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Marks Obtained</span>
                    <span className="text-xl font-bold text-foreground">
                      {submission.marksObtained} / {test.totalMarks}
                    </span>
                  </div>
                  {submission.remarks && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Teacher's Remarks</p>
                      <p className="text-foreground">{submission.remarks}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
