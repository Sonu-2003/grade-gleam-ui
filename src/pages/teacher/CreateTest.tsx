import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { availableBoards, availableSubjects, availableGrades, mockUsers } from '@/data/mockData';
import { Board } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Save, AlertCircle, Upload, FileText, X } from 'lucide-react';

interface FormErrors {
  subject?: string;
  board?: string;
  grade?: string;
  chapter?: string;
  totalMarks?: string;
  deadline?: string;
  assignedTo?: string;
  questionPaper?: string;
}

export default function CreateTest() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [subject, setSubject] = useState('');
  const [board, setBoard] = useState<Board | ''>('');
  const [grade, setGrade] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [chapter, setChapter] = useState('');
  const [questionPaperFile, setQuestionPaperFile] = useState<File | null>(null);
  const [totalMarks, setTotalMarks] = useState('');
  const [deadline, setDeadline] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!subject) newErrors.subject = 'Subject is required';
    if (!board) newErrors.board = 'Board is required';
    if (!grade) newErrors.grade = 'Grade is required';
    if (!chapter.trim()) newErrors.chapter = 'Chapter is required';
    if (!questionPaperFile) newErrors.questionPaper = 'Question paper PDF is required';
    if (!totalMarks || parseInt(totalMarks) <= 0) newErrors.totalMarks = 'Valid marks required';
    if (!deadline) newErrors.deadline = 'Deadline is required';
    if (selectedStudents.length === 0) newErrors.assignedTo = 'Select at least one student';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: 'Test Created',
      description: `${subject} test has been created and assigned successfully.`,
    });

    setIsSubmitting(false);
    navigate('/teacher/tests');
  };

  const students = mockUsers.filter(u => u.role === 'student');

  const toggleStudent = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId)
        ? prev.filter(s => s !== studentId)
        : [...prev, studentId]
    );
  };

  const selectAllStudents = () => {
    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students.map(s => s.id));
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Back button */}
      <Button 
        variant="ghost" 
        onClick={() => navigate(-1)}
        className="text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div>
        <h1 className="text-2xl font-bold text-foreground">Create New Test</h1>
        <p className="text-muted-foreground mt-1">
          Set up a new test and assign it to students.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Test Details</CardTitle>
            <CardDescription>Fill in the test information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Subject and Board */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger className={errors.subject ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {availableSubjects.map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.subject && (
                  <p className="text-xs text-destructive">{errors.subject}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="board">Board *</Label>
                <Select value={board} onValueChange={(v) => setBoard(v as Board)}>
                  <SelectTrigger className={errors.board ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select board" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {availableBoards.map(b => (
                      <SelectItem key={b} value={b}>{b}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.board && (
                  <p className="text-xs text-destructive">{errors.board}</p>
                )}
              </div>
            </div>

            {/* Grade and Year */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="grade">Grade *</Label>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger className={errors.grade ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {availableGrades.map(g => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.grade && (
                  <p className="text-xs text-destructive">{errors.grade}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2024"
                />
              </div>
            </div>

            {/* Chapter */}
            <div className="space-y-2">
              <Label htmlFor="chapter">Chapter / Topic *</Label>
              <Input
                id="chapter"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                placeholder="e.g., Quadratic Equations"
                className={errors.chapter ? 'border-destructive' : ''}
              />
              {errors.chapter && (
                <p className="text-xs text-destructive">{errors.chapter}</p>
              )}
            </div>

            {/* Upload Question Paper */}
            <div className="space-y-2">
              <Label>Upload Question Paper (PDF) *</Label>
              <input
                type="file"
                ref={fileInputRef}
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.type !== 'application/pdf') {
                      toast({
                        title: 'Invalid file type',
                        description: 'Please upload a PDF file only.',
                        variant: 'destructive',
                      });
                      return;
                    }
                    setQuestionPaperFile(file);
                  }
                }}
              />
              
              {!questionPaperFile ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-primary hover:bg-primary/5 ${
                    errors.questionPaper ? 'border-destructive' : 'border-border'
                  }`}
                >
                  <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    Click to upload question paper
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PDF files only, max 10MB
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-3 p-4 rounded-lg border border-border bg-muted/50">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {questionPaperFile.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(questionPaperFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuestionPaperFile(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              
              {errors.questionPaper && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.questionPaper}
                </p>
              )}
            </div>

            {/* Marks and Deadline */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="totalMarks">Total Marks *</Label>
                <Input
                  id="totalMarks"
                  type="number"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  placeholder="e.g., 50"
                  min="1"
                  className={errors.totalMarks ? 'border-destructive' : ''}
                />
                {errors.totalMarks && (
                  <p className="text-xs text-destructive">{errors.totalMarks}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="deadline">Deadline *</Label>
                <Input
                  id="deadline"
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className={errors.deadline ? 'border-destructive' : ''}
                />
                {errors.deadline && (
                  <p className="text-xs text-destructive">{errors.deadline}</p>
                )}
              </div>
            </div>

            {/* Assign to Students */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Assign to Students *</Label>
                <Button type="button" variant="ghost" size="sm" onClick={selectAllStudents}>
                  {selectedStudents.length === students.length ? 'Deselect All' : 'Select All'}
                </Button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {students.map((student) => (
                  <label
                    key={student.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedStudents.includes(student.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Checkbox
                      checked={selectedStudents.includes(student.id)}
                      onCheckedChange={() => toggleStudent(student.id)}
                    />
                    <div>
                      <p className="text-sm font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.email}</p>
                    </div>
                  </label>
                ))}
              </div>
              {errors.assignedTo && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.assignedTo}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end gap-3 mt-6">
          <Button 
            type="button" 
            variant="outline"
            onClick={() => navigate(-1)}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="gradient-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Creating...'
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Test
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
