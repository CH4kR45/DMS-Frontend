import { Badge } from './ui/badge';

type Status = 'completed' | 'pending' | 'archived' | 'overdue';

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<Status, { label: string; className: string }> = {
    completed: {
      label: 'Completed',
      className: 'bg-[#76BA1B] text-white hover:bg-[#76BA1B]/90'
    },
    pending: {
      label: 'Pending',
      className: 'bg-[#FCE300] text-[#1F2937] hover:bg-[#FCE300]/90'
    },
    archived: {
      label: 'Archived',
      className: 'bg-muted text-muted-foreground hover:bg-muted/80'
    },
    overdue: {
      label: 'Overdue',
      className: 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
    }
  };

  const variant = variants[status];

  return (
    <Badge className={variant.className}>
      {variant.label}
    </Badge>
  );
}
