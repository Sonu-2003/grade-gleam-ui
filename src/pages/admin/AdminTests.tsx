import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, FileText, Clock, CheckCircle, MoreVertical, Calendar } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockTests, mockUsers, mockSubmissions } from '@/data/mockData';
import { format } from 'date-fns';

export default function AdminTests() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredTests = mockTests.filter(test =>
    test.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTeacherName = (teacherId: string) => {
    const teacher = mockUsers.find(u => u.id === teacherId);
    return teacher?.name || 'Unknown';
  };

  const getSubmissionStats = (testId: string) => {
    const submissions = mockSubmissions.filter(s => s.testId === testId);
    const evaluated = submissions.filter(s => s.status === 'evaluated').length;
    const pending = submissions.filter(s => s.status === 'submitted').length;
    const notSubmitted = submissions.filter(s => s.status === 'not_submitted').length;
    return { evaluated, pending, notSubmitted, total: submissions.length };
  };

  const isDeadlinePassed = (deadline: string) => {
    return new Date(deadline) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">All Tests</h1>
        <p className="text-muted-foreground">
          Monitor all tests created across your institute
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Tests</p>
                <p className="text-2xl font-bold">{mockTests.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-500/10">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">
                  {mockTests.filter(t => isDeadlinePassed(t.deadline)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-500/10">
                <Clock className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">
                  {mockTests.filter(t => !isDeadlinePassed(t.deadline)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-amber-500/10">
                <Calendar className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold">
                  {mockSubmissions.filter(s => s.status === 'submitted').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tests Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <CardTitle className="flex-1">All Tests</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Chapter</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Submissions</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTests.map((test) => {
                  const stats = getSubmissionStats(test.id);
                  const isPast = isDeadlinePassed(test.deadline);
                  return (
                    <TableRow key={test.id}>
                      <TableCell className="font-medium">{test.subject}</TableCell>
                      <TableCell className="text-muted-foreground max-w-48 truncate">
                        {test.chapter}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{test.grade}</Badge>
                      </TableCell>
                      <TableCell>{getTeacherName(test.createdBy)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className={isPast ? 'text-muted-foreground' : ''}>
                            {format(new Date(test.deadline), 'MMM d, yyyy')}
                          </span>
                          {isPast && (
                            <Badge variant="outline" className="text-muted-foreground">
                              Ended
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-green-600">{stats.evaluated}</span>
                          <span className="text-muted-foreground">/</span>
                          <span className="text-amber-600">{stats.pending}</span>
                          <span className="text-muted-foreground">/</span>
                          <span className="text-muted-foreground">{stats.notSubmitted}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>View Submissions</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Delete Test
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredTests.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No tests found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
