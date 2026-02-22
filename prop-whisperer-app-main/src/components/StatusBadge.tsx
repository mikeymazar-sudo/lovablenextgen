import { cn } from '@/lib/utils';
import type { PropertyStatus } from '@/types';

const statusConfig: Record<PropertyStatus, { label: string; className: string }> = {
  new: { label: 'New', className: 'bg-status-new/15 text-status-new border-status-new/30' },
  warm: { label: 'Warm', className: 'bg-status-warm/15 text-status-warm border-status-warm/30' },
  reach_out: { label: 'Reach Out', className: 'bg-status-reach-out/15 text-status-reach-out border-status-reach-out/30' },
  closed: { label: 'Closed', className: 'bg-status-closed/15 text-status-closed border-status-closed/30' },
};

export default function StatusBadge({ status, className }: { status: PropertyStatus; className?: string }) {
  const config = statusConfig[status];
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border', config.className, className)}>
      {config.label}
    </span>
  );
}
