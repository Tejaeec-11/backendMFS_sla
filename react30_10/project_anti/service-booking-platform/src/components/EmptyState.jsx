import { Inbox } from 'lucide-react';

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center border border-[#E5E5E5] bg-[#F7F7F7] px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center border border-[#E5E5E5] bg-[#FFFFFF]">
        <Icon className="h-5 w-5 text-[#171717]" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#171717]">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-[#737373]">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
