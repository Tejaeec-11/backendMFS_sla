import { CategoryIcon } from './CategoryIcon';

export function ServiceIllustration({ categoryIcon = 'Wrench', label = 'Verified Service' }) {
  return (
    <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#E5E5E5] bg-[#F7F7F7]">
      <svg
        viewBox="0 0 320 140"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 35H320M0 70H320M0 105H320M80 0V140M160 0V140M240 0V140"
          stroke="#E5E5E5"
          strokeWidth="1"
        />
        <rect
          x="124"
          y="34"
          width="72"
          height="72"
          fill="#FFFFFF"
          stroke="#E5E5E5"
          strokeWidth="1"
        />
      </svg>
      <div className="absolute flex flex-col items-center gap-2">
        <div className="flex h-11 w-11 items-center justify-center border border-[#171717] bg-[#FFFFFF]">
          <CategoryIcon name={categoryIcon} className="h-5 w-5 text-[#171717]" />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-widest text-[#737373]">
          {label}
        </span>
      </div>
    </div>
  );
}
