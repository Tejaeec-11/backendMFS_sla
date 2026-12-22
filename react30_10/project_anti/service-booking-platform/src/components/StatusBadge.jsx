import {
  Check,
  Clock,
  Loader2,
  X,
} from 'lucide-react';
import { BOOKING_STATUS_LABELS } from '../utils/constants';

export function StatusBadge({ status }) {
  const normalized = String(status || '').toLowerCase();
  const label = BOOKING_STATUS_LABELS[normalized] || status;

  let styleClass = 'border-[#E5E5E5] bg-[#F7F7F7] text-[#171717]';
  let Icon = Clock;

  if (normalized === 'completed' || normalized === 'approved' || normalized === 'active') {
    styleClass = 'border-[#171717] bg-[#171717] text-[#FFFFFF]';
    Icon = Check;
  } else if (normalized === 'confirmed') {
    styleClass = 'border-[#171717] bg-[#FFFFFF] text-[#171717]';
    Icon = Check;
  } else if (normalized === 'in_progress') {
    styleClass = 'border-[#E5E5E5] bg-[#F2F2F2] text-[#171717]';
    Icon = Loader2;
  } else if (normalized === 'cancelled' || normalized === 'rejected' || normalized === 'suspended') {
    styleClass = 'border-[#E5E5E5] bg-[#FFFFFF] text-[#737373]';
    Icon = X;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize tracking-tight ${styleClass}`}
    >
      <Icon className="h-3 w-3" strokeWidth={2} />
      <span>{label}</span>
    </span>
  );
}
