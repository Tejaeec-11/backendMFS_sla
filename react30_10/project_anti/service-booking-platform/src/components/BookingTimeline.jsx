import { Check, Circle, X } from 'lucide-react';
import { BOOKING_STATUS } from '../utils/constants';

const STEPS = [
  { key: BOOKING_STATUS.PENDING, label: 'Requested' },
  { key: BOOKING_STATUS.CONFIRMED, label: 'Confirmed' },
  { key: BOOKING_STATUS.IN_PROGRESS, label: 'In Progress' },
  { key: BOOKING_STATUS.COMPLETED, label: 'Completed' },
];

export function BookingTimeline({ status }) {
  if (status === BOOKING_STATUS.CANCELLED || status === BOOKING_STATUS.REJECTED) {
    return (
      <div className="flex items-center gap-2 border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs text-[#737373]">
        <X className="h-3.5 w-3.5 text-[#171717]" />
        <span>
          Booking {status === BOOKING_STATUS.CANCELLED ? 'cancelled by customer' : 'declined by provider'}.
        </span>
      </div>
    );
  }

  const activeIndex = Math.max(
    0,
    STEPS.findIndex((step) => step.key === status)
  );

  return (
    <div className="grid grid-cols-4 gap-2">
      {STEPS.map((step, index) => {
        const done = index <= activeIndex;
        return (
          <div key={step.key} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center border text-[10px] ${
                  done
                    ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
                    : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#A3A3A3]'
                }`}
              >
                {done ? <Check className="h-3 w-3" strokeWidth={2.25} /> : <Circle className="h-2 w-2" />}
              </span>
              <div
                className={`h-[1px] flex-1 ${
                  index < STEPS.length - 1
                    ? index < activeIndex
                      ? 'bg-[#171717]'
                      : 'bg-[#E5E5E5]'
                    : 'bg-transparent'
                }`}
              />
            </div>
            <span
              className={`text-[11px] font-medium ${
                done ? 'text-[#171717]' : 'text-[#A3A3A3]'
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
