import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { RatingStars } from '../components/RatingStars';
import { ServiceCard } from '../components/ServiceCard';
import { usePlatform } from '../hooks/usePlatform';
import { ROLES } from '../utils/constants';
import { formatDate, getInitials, getProviderStats } from '../utils/formatters';

export function ProviderProfilePage() {
  const { id } = useParams();
  const { users, services, categories, reviews } = usePlatform();

  const provider = useMemo(
    () => users.find((u) => u.id === id && u.role === ROLES.PROVIDER),
    [users, id]
  );

  const providerServices = useMemo(
    () => services.filter((s) => s.providerId === id && s.isActive),
    [services, id]
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const stats = useMemo(
    () => (provider ? getProviderStats(provider.id, reviews, services) : null),
    [provider, reviews, services]
  );

  const providerReviews = useMemo(() => {
    const userMap = new Map(users.map((u) => [u.id, u]));
    const serviceMap = new Map(services.map((s) => [s.id, s]));
    return reviews
      .filter((r) => r.providerId === id)
      .map((r) => ({
        ...r,
        author: userMap.get(r.customerId),
        service: serviceMap.get(r.serviceId),
      }));
  }, [reviews, users, services, id]);

  if (!provider) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Provider profile not found"
          description="The requested service provider does not exist."
          action={
            <Link
              to="/services"
              className="bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF]"
            >
              Browse Services
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FFFFFF] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>

        {/* Provider Header */}
        <div className="mt-6 border border-[#E5E5E5] bg-[#F7F7F7] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#171717] bg-[#FFFFFF] text-lg font-bold text-[#171717]">
                {getInitials(provider.name)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight text-[#171717]">
                    {provider.businessName || provider.name}
                  </h1>
                  {provider.verified && (
                    <span className="inline-flex items-center gap-1 border border-[#171717] bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-medium text-[#171717]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified Pro
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[#737373]">
                  {provider.name} · {provider.specialty}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#737373]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {provider.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    {provider.experienceYears || 1} years experience
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {provider.availability || 'Mon - Fri'}
                  </span>
                </div>
              </div>
            </div>

            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-4 sm:min-w-[210px]">
              <p className="text-xs font-medium uppercase tracking-wider text-[#737373]">
                Overall Rating
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                <span className="text-2xl font-bold text-[#171717]">
                  {stats?.averageRating > 0 ? stats.averageRating.toFixed(1) : 'New'}
                </span>
                <RatingStars rating={stats?.averageRating || 0} />
              </div>
              <p className="mt-1 text-xs text-[#737373]">
                {stats?.reviewCount || 0} verified review{stats?.reviewCount === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          <p className="mt-6 border-t border-[#E5E5E5] pt-5 text-sm leading-relaxed text-[#737373]">
            {provider.bio}
          </p>
        </div>

        {/* Services Offered */}
        <section className="mt-12">
          <h2 className="text-xl font-bold tracking-tight text-[#171717]">
            Services Offered ({providerServices.length})
          </h2>
          {providerServices.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="No active services listed"
                description="This provider does not currently have active services published."
              />
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {providerServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  category={categoryMap.get(service.categoryId)}
                  provider={provider}
                  rating={stats?.averageRating || 0}
                  reviewCount={stats?.reviewCount || 0}
                />
              ))}
            </div>
          )}
        </section>

        {/* Reviews */}
        <section className="mt-14 border-t border-[#E5E5E5] pt-10">
          <h2 className="text-xl font-bold tracking-tight text-[#171717]">
            Customer Feedback ({providerReviews.length})
          </h2>
          {providerReviews.length === 0 ? (
            <p className="mt-4 text-sm text-[#737373]">
              No reviews have been submitted for this provider yet.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {providerReviews.map((review) => (
                <div key={review.id} className="border border-[#E5E5E5] bg-[#F7F7F7] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#171717]">
                      {review.author?.name || 'Customer'}
                    </span>
                    <span className="text-xs text-[#737373]">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <RatingStars rating={review.rating} />
                    {review.service && (
                      <span className="text-xs text-[#737373]">{review.service.title}</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#737373]">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
