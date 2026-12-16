import { Star } from 'lucide-react';

export function RatingStars({
  rating = 0,
  interactive = false,
  onChange,
  size = 'sm',
}) {
  const dimension = size === 'lg' ? 'h-5 w-5' : 'h-3.5 w-3.5';
  const rounded = Math.round(Number(rating) || 0);

  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((value) => {
        const filled = value <= (interactive ? Number(rating) : rounded);
        if (interactive) {
          return (
            <button
              key={value}
              type="button"
              onClick={() => onChange?.(value)}
              className="rounded p-0.5 transition-colors hover:bg-[#F2F2F2]"
              aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
            >
              <Star
                className={`${dimension} ${
                  filled ? 'fill-[#171717] text-[#171717]' : 'text-[#A3A3A3]'
                }`}
                strokeWidth={1.75}
              />
            </button>
          );
        }
        return (
          <Star
            key={value}
            className={`${dimension} ${
              filled ? 'fill-[#171717] text-[#171717]' : 'text-[#E5E5E5]'
            }`}
            strokeWidth={1.75}
          />
        );
      })}
    </div>
  );
}
