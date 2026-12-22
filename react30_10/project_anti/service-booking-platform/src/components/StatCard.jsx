export function StatCard({ label, value, helper, icon: Icon }) {
  return (
    <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[#737373]">
          {label}
        </span>
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center border border-[#E5E5E5] bg-[#F7F7F7]">
            <Icon className="h-4 w-4 text-[#171717]" strokeWidth={1.75} />
          </span>
        )}
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-[#171717]">{value}</p>
      {helper && <p className="mt-1 text-xs text-[#737373]">{helper}</p>}
    </div>
  );
}
