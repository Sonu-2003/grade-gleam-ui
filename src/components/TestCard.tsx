import { Test, SubmissionStatus } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { StatusBadge, DeadlineBadge } from './StatusBadge';
import { BookOpen, Calendar, GraduationCap, ChevronRight, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestCardProps {
  test: Test;
  status: SubmissionStatus;
  onClick?: () => void;
  className?: string;
}

export function TestCard({ test, status, onClick, className }: TestCardProps) {
  return (
    <Card 
      className={cn(
        'card-interactive cursor-pointer group overflow-hidden',
        className
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary" className="text-xs font-normal">
                {test.board}
              </Badge>
              <Badge variant="outline" className="text-xs font-normal">
                {test.grade}
              </Badge>
            </div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {test.subject}
            </h3>
          </div>
          <StatusBadge status={status} />
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-1 mb-3">
          {test.chapter}
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{test.totalMarks} marks</span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{test.year}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-3 border-t border-border flex items-center justify-between">
        <DeadlineBadge deadline={test.deadline} />
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-primary hover:text-primary group-hover:translate-x-1 transition-transform"
        >
          View
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}
