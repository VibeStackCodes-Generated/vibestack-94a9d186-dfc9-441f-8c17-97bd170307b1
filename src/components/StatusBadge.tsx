import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const statusConfig: Record<string, { label: string; className: string }> = {
  confirmed: { label: 'Confirmed', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  'in-progress': { label: 'In Progress', className: 'bg-amber-100 text-amber-700 hover:bg-amber-100' },
  completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' },
  cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
  'no-show': { label: 'No Show', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
};

export default function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || statusConfig.confirmed;
  return (
    <Badge variant="secondary" className={cn('font-medium text-xs', config.className)}>
      {config.label}
    </Badge>
  );
}
