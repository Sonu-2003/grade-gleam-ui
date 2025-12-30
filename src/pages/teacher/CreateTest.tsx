import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { availableBoards, availableSubjects, availableGrades, mockBatches } from '@/data/mockData';
import { Board } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';

interface FormErrors {
  subject?: string;
  board?: string;
  grade?: string;
  chapter?: string;
  totalMarks?: string;
  deadline?: string;
  assignedTo?: string;
}

export default function CreateTest() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Form state
  const [subject, setSubject] = useState('');
  const [board, setBoard] = useState<Board | ''>('');
  const [grade, setGrade] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [chapter, setChapter] = useState('');
  const [instructions, setInstructions] = useState('');
  const [totalMarks, setTotalMarks] = useState('');
  const [deadline, setDeadline] = useState('');
  const [selectedBatches, setSelectedBatches] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!subject) newErrors.subject = 'Subject is required';
    if (!board) newErrors.board = 'Board is required';
    if (!grade) newErrors.grade = 'Grade is required';
    if (!chapter.trim()) newErrors.chapter = 'Chapter is required';
    if (!totalMarks || parseInt(totalMarks) <= 0) newErrors.totalMarks = 'Valid marks required';
    if (!deadline) newErrors.deadline = 'Deadline is required';
    if (selectedBatches.length === 0) newErrors.assignedTo = 'Select at least one batch';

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

  const toggleBatch = (batchName: string) => {
    setSelectedBatches(prev => 
      prev.includes(batchName)
        ? prev.filter(b => b !== batchName)
        : [...prev, batchName]
    );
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

            {/* Instructions */}
            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Enter test instructions for students..."
                rows={4}
              />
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

            {/* Assign to Batches */}
            <div className="space-y-3">
              <Label>Assign to Batches *</Label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {mockBatches.map((batch) => (
                  <label
                    key={batch.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedBatches.includes(batch.name)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Checkbox
                      checked={selectedBatches.includes(batch.name)}
                      onCheckedChange={() => toggleBatch(batch.name)}
                    />
                    <div>
                      <p className="text-sm font-medium">{batch.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {batch.studentIds.length} students
                      </p>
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
