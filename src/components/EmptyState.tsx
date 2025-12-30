import { LucideIcon, FileX, Inbox, Search, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'search' | 'error';
}

const variantConfig = {
  default: { icon: Inbox, iconColor: 'text-muted-foreground' },
  search: { icon: Search, iconColor: 'text-muted-foreground' },
  error: { icon: AlertCircle, iconColor: 'text-destructive' },
};

export function EmptyState({ 
  icon, 
  title, 
  description, 
  action, 
  className,
  variant = 'default' 
}: EmptyStateProps) {
  const config = variantConfig[variant];
  const Icon = icon || config.icon;

  return (
    <div className={cn('empty-state', className)}>
      <div className={cn(
        'w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4',
        variant === 'error' && 'bg-destructive/10'
      )}>
        <Icon className={cn('h-8 w-8', config.iconColor)} />
      </div>
      <h3 className="text-lg font-medium text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm mb-4">{description}</p>
      )}
      {action}
    </div>
  );
}
