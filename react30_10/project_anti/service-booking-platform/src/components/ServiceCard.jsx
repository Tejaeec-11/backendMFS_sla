import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { RatingStars } from './RatingStars';
import { ServiceIllustration } from './ServiceIllustration';

export function ServiceCard({
  service,
  category,
  provider,
  rating = 0,
  reviewCount = 0,
}) {
  return (
    <article className="flex flex-col border border-[#E5E5E5] bg-[#FFFFFF] transition-colors hover:border-[#171717]">
      <ServiceIllustration
        categoryIcon={category?.icon}
        label={category?.name || 'Local Service'}
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-xs font-medium text-[#737373]">
            {category?.name || 'Service'}
          </span>
          <div className="flex items-center gap-1.5">
            <RatingStars rating={rating} />
            <span className="text-xs font-medium text-[#171717]">
              {rating > 0 ? rating.toFixed(1) : 'New'}
            </span>
            {reviewCount > 0 && (
              <span className="text-xs text-[#737373]">({reviewCount})</span>
            )}
          </div>
        </div>

        <h3 className="mt-3 text-base font-semibold leading-snug text-[#171717]">
          <Link to={`/services/${service.id}`} className="hover:underline underline-offset-4">
            {service.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#737373]">
          {service.description}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-[#E5E5E5] pt-3 text-xs text-[#737373]">
          <div className="flex items-center justify-between">
            <span>Provider</span>
            <Link
              to={`/providers/${provider?.id}`}
              className="font-medium text-[#171717] hover:underline underline-offset-4"
            >
              {provider?.businessName || provider?.name || 'Independent Pro'}
            </Link>
          </div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {service.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {service.duration}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E5E5E5] pt-4">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#737373]">
              Starting at
            </span>
            <span className="text-lg font-semibold text-[#171717]">
              {formatCurrency(service.price)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to={`/services/${service.id}`}
              className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
            >
              Details
            </Link>
            <Link
              to={`/book/${service.id}`}
              className="bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
