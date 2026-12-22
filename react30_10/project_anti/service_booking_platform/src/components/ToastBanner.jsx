import { Check, X } from 'lucide-react';
import { usePlatform } from '../hooks/usePlatform';

export function ToastBanner() {
  const { toast, dismissToast } = usePlatform();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 border border-[#171717] bg-[#FFFFFF] px-4 py-3">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#171717] text-[#FFFFFF]">
        <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
      </span>
      <p className="text-sm font-medium text-[#171717]">{toast.message}</p>
      <button
        type="button"
        onClick={dismissToast}
        className="ml-2 text-[#737373] transition-colors hover:text-[#171717]"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
