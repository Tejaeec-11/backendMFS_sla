import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { RatingStars } from '../components/RatingStars';
import { ServiceIllustration } from '../components/ServiceIllustration';
import { usePlatform } from '../hooks/usePlatform';
import { formatCurrency, formatDate, getInitials, getProviderStats } from '../utils/formatters';

export function ServiceDetailsPage() {
  const { id } = useParams();
  const { services, categories, users, reviews } = usePlatform();

  const service = useMemo(() => services.find((s) => s.id === id), [services, id]);
  const provider = useMemo(
    () => (service ? users.find((u) => u.id === service.providerId) : null),
    [users, service]
  );
  const category = useMemo(
    () => (service ? categories.find((c) => c.id === service.categoryId) : null),
    [categories, service]
  );

  const stats = useMemo(
    () => (provider ? getProviderStats(provider.id, reviews, services) : null),
    [provider, reviews, services]
  );

  const serviceReviews = useMemo(() => {
    if (!service) return [];
    const userMap = new Map(users.map((u) => [u.id, u]));
    return reviews
      .filter((r) => r.serviceId === service.id || r.providerId === service.providerId)
      .map((r) => ({ ...r, author: userMap.get(r.customerId) }));
  }, [reviews, service, users]);

  if (!service || !provider) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Service not found"
          description="This service may have been removed or is temporarily unavailable."
          action={
            <Link
              to="/services"
              className="bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF]"
            >
              Return to Services
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FFFFFF] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-8">
            <div className="border border-[#E5E5E5] bg-[#FFFFFF]">
              <ServiceIllustration
                categoryIcon={category?.icon}
                label={provider.businessName || provider.name}
              />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1 text-xs font-medium text-[#737373]">
                    {category?.name}
                  </span>
                  <div className="flex items-center gap-4 text-xs text-[#737373]">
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

                <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                  {service.title}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#737373] sm:text-base">
                  {service.description}
                </p>

                {Array.isArray(service.included) && service.included.length > 0 && (
                  <div className="mt-8 border-t border-[#E5E5E5] pt-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-[#171717]">
                      What Is Included
                    </h2>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 border border-[#E5E5E5] bg-[#F7F7F7] p-3 text-sm text-[#171717]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews */}
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-[#171717]">
                    Customer Reviews
                  </h2>
                  <p className="text-xs text-[#737373]">
                    Verified feedback for {provider.businessName || provider.name}
                  </p>
                </div>
                {stats && (
                  <div className="flex items-center gap-2">
                    <RatingStars rating={stats.averageRating} />
                    <span className="text-sm font-semibold text-[#171717]">
                      {stats.averageRating > 0 ? stats.averageRating.toFixed(1) : 'New'}
                    </span>
                  </div>
                )}
              </div>

              {serviceReviews.length === 0 ? (
                <p className="mt-5 text-sm text-[#737373]">
                  No customer reviews yet. Book this service to share the first review.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {serviceReviews.map((review) => (
                    <div
                      key={review.id}
                      className="border border-[#E5E5E5] bg-[#F7F7F7] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#171717]">
                          {review.author?.name || 'Verified Customer'}
                        </span>
                        <span className="text-xs text-[#737373]">
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <RatingStars rating={review.rating} />
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                Fixed Service Rate
              </p>
              <p className="mt-2 text-3xl font-bold text-[#171717]">
                {formatCurrency(service.price)}
              </p>
              <p className="mt-1 text-xs text-[#737373]">
                Estimated duration: {service.duration}
              </p>

              <Link
                to={`/book/${service.id}`}
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#171717] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>

              <div className="mt-4 flex items-center gap-2 border-t border-[#E5E5E5] pt-4 text-xs text-[#737373]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#171717]" />
                <span>Free cancellation while booking status is Pending.</span>
              </div>
            </div>

            <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                Service Provider
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#171717] bg-[#FFFFFF] text-xs font-semibold text-[#171717]">
                  {getInitials(provider.name)}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#171717]">
                    {provider.businessName || provider.name}
                  </h3>
                  <p className="text-xs text-[#737373]">{provider.specialty}</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#737373]">{provider.bio}</p>
              <div className="mt-4 space-y-1.5 border-t border-[#E5E5E5] pt-4 text-xs text-[#737373]">
                <div className="flex justify-between">
                  <span>Experience</span>
                  <span className="font-medium text-[#171717]">
                    {provider.experienceYears || 1} years
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Availability</span>
                  <span className="font-medium text-[#171717]">
                    {provider.availability || 'Flexible'}
                  </span>
                </div>
              </div>
              <Link
                to={`/providers/${provider.id}`}
                className="mt-5 block w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2.5 text-center text-xs font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
              >
                View Provider Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
