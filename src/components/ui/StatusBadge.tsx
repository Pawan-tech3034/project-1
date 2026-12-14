import { CheckCircle2, Clock, PauseCircle, AlertCircle } from 'lucide-react';
import { MembershipStatus } from '../../types';

interface StatusBadgeProps {
  status: MembershipStatus;
  size?: 'sm' | 'md';
}

const STATUS_STYLES: Record<
  MembershipStatus,
  {
    wrapper: string;
    dot: string;
    Icon: typeof CheckCircle2;
  }
> = {
  Active: {
    wrapper: 'bg-zinc-900 text-white border-zinc-900',
    dot: 'bg-white',
    Icon: CheckCircle2,
  },
  'Expiring Soon': {
    wrapper: 'bg-zinc-200/90 text-zinc-900 border-zinc-300',
    dot: 'bg-zinc-700',
    Icon: Clock,
  },
  Expired: {
    wrapper: 'bg-white text-zinc-900 border-zinc-900 border-dashed',
    dot: 'bg-zinc-900',
    Icon: AlertCircle,
  },
  Paused: {
    wrapper: 'bg-zinc-100 text-zinc-600 border-zinc-200',
    dot: 'bg-zinc-400',
    Icon: PauseCircle,
  },
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const style = STATUS_STYLES[status];
  const Icon = style.Icon;
  const padding = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium tracking-tight whitespace-nowrap ${padding} ${style.wrapper}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
