import { mockTests } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Calendar, Users } from 'lucide-react';

export default function ManageTests() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Tests</h1>
          <p className="text-muted-foreground mt-1">
            View and manage all created tests.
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

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Tests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Chapter</TableHead>
                  <TableHead>Board</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead className="text-center">Marks</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Assigned To</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTests.map((test) => (
                  <TableRow key={test.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{test.subject}</TableCell>
                    <TableCell className="text-muted-foreground max-w-xs truncate">
                      {test.chapter}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{test.board}</Badge>
                    </TableCell>
                    <TableCell>{test.grade}</TableCell>
                    <TableCell className="text-center">{test.totalMarks}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(test.deadline).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Users className="h-3.5 w-3.5" />
                        {test.assignedTo.length} student(s)
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
