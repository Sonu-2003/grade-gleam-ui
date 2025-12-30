import { SubmissionStatus } from '@/types';
import { cn } from '@/lib/utils';
import { Clock, CheckCircle2, AlertCircle, FileCheck } from 'lucide-react';

interface StatusBadgeProps {
  status: SubmissionStatus;
  className?: string;
}

const statusConfig = {
  not_submitted: {
    label: 'Not Submitted',
    className: 'badge-pending',
    icon: Clock,
  },
  submitted: {
    label: 'Submitted',
    className: 'badge-submitted',
    icon: FileCheck,
  },
  evaluated: {
    label: 'Evaluated',
    className: 'badge-evaluated',
    icon: CheckCircle2,
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span className={cn('badge-status', config.className, className)}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </span>
  );
}

interface DeadlineBadgeProps {
  deadline: string;
  className?: string;
}

export function DeadlineBadge({ deadline, className }: DeadlineBadgeProps) {
  const deadlineDate = new Date(deadline);
  const now = new Date();
  const isOverdue = deadlineDate < now;
  const isUrgent = !isOverdue && (deadlineDate.getTime() - now.getTime()) < 24 * 60 * 60 * 1000;

  return (
    <span 
      className={cn(
        'badge-status',
        isOverdue ? 'badge-overdue' : isUrgent ? 'badge-pending' : 'bg-muted text-muted-foreground',
        className
      )}
    >
      {isOverdue ? (
        <>
          <AlertCircle className="h-3 w-3 mr-1" />
          Overdue
        </>
      ) : (
        <>
          <Clock className="h-3 w-3 mr-1" />
          {deadlineDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </>
      )}
    </span>
  );
}
