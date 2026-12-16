import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Search, ShieldCheck } from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { RatingStars } from '../components/RatingStars';
import { ServiceCard } from '../components/ServiceCard';
import { usePlatform } from '../hooks/usePlatform';
import { formatCurrency, getInitials, getProviderStats } from '../utils/formatters';

export function HomePage() {
  const { categories, publicServices, approvedProviders, reviews, services } = usePlatform();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/services?q=${encodeURIComponent(query)}` : '/services');
  };

  const featuredServices = useMemo(() => publicServices.slice(0, 6), [publicServices]);

  const topProviders = useMemo(() => {
    return [...approvedProviders]
      .map((provider) => ({
        provider,
        stats: getProviderStats(provider.id, reviews, services),
      }))
      .sort((a, b) => b.stats.averageRating - a.stats.averageRating)
      .slice(0, 4);
  }, [approvedProviders, reviews, services]);

  const providerMap = useMemo(
    () => new Map(approvedProviders.map((p) => [p.id, p])),
    [approvedProviders]
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero Section */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#737373]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#171717]" />
              Vetted Independent Professionals
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
              Book trusted local home services with transparent pricing.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#737373] sm:text-lg">
              Connect directly with vetted electricians, plumbers, AC technicians, house
              cleaners, painters, carpenters, and appliance specialists in your city.
            </p>

            <form
              onSubmit={handleQuickSearch}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for AC repair, leak detection, panel check..."
                  className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-3 pl-10 pr-4 text-sm text-[#171717] outline-none transition-colors focus:border-[#171717]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#171717] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
              >
                <span>Find Services</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#737373]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#171717]" />
                Fixed upfront service rates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#171717]" />
                Verified provider reviews
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#171717]" />
                Real-time booking tracking
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-6 sm:p-8">
              <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6">
                <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#737373]">
                      Platform Snapshot
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#171717]">
                      Marketplace Overview
                    </p>
                  </div>
                  <span className="border border-[#171717] px-2.5 py-1 text-xs font-medium text-[#171717]">
                    Live
                  </span>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-4">
                  <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-4">
                    <dt className="text-xs text-[#737373]">Service Categories</dt>
                    <dd className="mt-1 text-2xl font-bold text-[#171717]">{categories.length}</dd>
                  </div>
                  <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-4">
                    <dt className="text-xs text-[#737373]">Approved Vendors</dt>
                    <dd className="mt-1 text-2xl font-bold text-[#171717]">
                      {approvedProviders.length}
                    </dd>
                  </div>
                  <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-4">
                    <dt className="text-xs text-[#737373]">Active Services</dt>
                    <dd className="mt-1 text-2xl font-bold text-[#171717]">
                      {publicServices.length}
                    </dd>
                  </div>
                  <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-4">
                    <dt className="text-xs text-[#737373]">Verified Reviews</dt>
                    <dd className="mt-1 text-2xl font-bold text-[#171717]">{reviews.length}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                  <Link
                    to="/services"
                    className="flex-1 bg-[#171717] py-2.5 text-center text-xs font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
                  >
                    Browse Catalog
                  </Link>
                  <Link
                    to="/signup"
                    className="flex-1 border border-[#E5E5E5] bg-[#FFFFFF] py-2.5 text-center text-xs font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
                  >
                    Join as Provider
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="border-b border-[#E5E5E5] bg-[#F7F7F7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                Categories
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                Specialized trades for every room
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] hover:underline underline-offset-4"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/services?category=${category.id}`}
                className="group flex flex-col justify-between border border-[#E5E5E5] bg-[#FFFFFF] p-5 transition-colors hover:border-[#171717]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center border border-[#E5E5E5] bg-[#F7F7F7] transition-colors group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-[#FFFFFF]">
                    <CategoryIcon
                      name={category.icon}
                      className="h-4 w-4 transition-colors group-hover:text-[#FFFFFF]"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#171717]">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#737373]">
                    {category.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#171717]">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                Featured Services
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                Ready-to-book appointments
              </h2>
            </div>
            <Link
              to="/services"
              className="border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
            >
              Browse Full Catalog
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => {
              const provider = providerMap.get(service.providerId);
              const category = categoryMap.get(service.categoryId);
              const stats = getProviderStats(service.providerId, reviews, services);
              return (
                <ServiceCard
                  key={service.id}
                  service={service}
                  category={category}
                  provider={provider}
                  rating={stats.averageRating}
                  reviewCount={stats.reviewCount}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Providers & How It Works */}
      <section className="border-b border-[#E5E5E5] bg-[#F7F7F7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              Featured Specialists
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
              Top-rated independent providers
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topProviders.map(({ provider, stats }) => (
              <Link
                key={provider.id}
                to={`/providers/${provider.id}`}
                className="flex flex-col justify-between border border-[#E5E5E5] bg-[#FFFFFF] p-5 transition-colors hover:border-[#171717]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#171717] bg-[#F7F7F7] text-xs font-semibold text-[#171717]">
                      {getInitials(provider.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[#171717]">
                        {provider.businessName || provider.name}
                      </h3>
                      <p className="truncate text-xs text-[#737373]">{provider.specialty}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#E5E5E5] pt-3">
                    <RatingStars rating={stats.averageRating} />
                    <span className="text-xs font-medium text-[#171717]">
                      {stats.averageRating > 0 ? `${stats.averageRating.toFixed(1)} (${stats.reviewCount})` : 'New'}
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-[#737373]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {provider.location}
                  </span>
                  <span>From {formatCurrency(stats.startingPrice)}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-14 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Compare Verified Services',
                desc: 'Filter by trade category, city, budget, and customer ratings before booking.',
              },
              {
                step: '02',
                title: 'Schedule Date & Time',
                desc: 'Pick an available arrival window, enter your service address, and confirm upfront.',
              },
              {
                step: '03',
                title: 'Track Status & Review',
                desc: 'Monitor provider confirmation through completion and leave a verified rating.',
              },
            ].map((item) => (
              <div key={item.step} className="border border-[#E5E5E5] bg-[#FFFFFF] p-6">
                <span className="text-xs font-semibold tracking-widest text-[#737373]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#171717]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#737373]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
