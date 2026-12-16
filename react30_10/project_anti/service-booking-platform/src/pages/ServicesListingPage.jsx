import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { ServiceCard } from '../components/ServiceCard';
import { usePlatform } from '../hooks/usePlatform';
import { LOCATIONS } from '../utils/constants';
import { getProviderStats } from '../utils/formatters';

export function ServicesListingPage() {
  const { publicServices, categories, approvedProviders, reviews, services, loading } =
    usePlatform();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramQ !== null) setQuery(paramQ);
  }, [searchParams]);

  const providerMap = useMemo(
    () => new Map(approvedProviders.map((p) => [p.id, p])),
    [approvedProviders]
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const availableLocations = useMemo(() => {
    const set = new Set([...LOCATIONS, ...publicServices.map((s) => s.location)]);
    return Array.from(set).sort();
  }, [publicServices]);

  const enrichedAndFiltered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const list = publicServices
      .map((service) => {
        const provider = providerMap.get(service.providerId);
        const category = categoryMap.get(service.categoryId);
        const stats = getProviderStats(service.providerId, reviews, services);
        return {
          service,
          provider,
          category,
          rating: stats.averageRating,
          reviewCount: stats.reviewCount,
        };
      })
      .filter(({ service, provider, category }) => {
        if (selectedCategory !== 'all' && service.categoryId !== selectedCategory) {
          return false;
        }
        if (selectedLocation !== 'all' && service.location !== selectedLocation) {
          return false;
        }
        if (maxPrice !== 'all' && Number(service.price) > Number(maxPrice)) {
          return false;
        }
        if (normalizedQuery) {
          const haystack = [
            service.title,
            service.description,
            category?.name,
            provider?.businessName,
            provider?.name,
            service.location,
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(normalizedQuery)) return false;
        }
        return true;
      });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.service.price - b.service.price);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.service.price - a.service.price);
    }
    if (sortBy === 'rating_desc') {
      return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return list;
  }, [
    publicServices,
    providerMap,
    categoryMap,
    reviews,
    services,
    selectedCategory,
    selectedLocation,
    maxPrice,
    query,
    sortBy,
  ]);

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedLocation('all');
    setMaxPrice('all');
    setSortBy('recommended');
    setSearchParams({});
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FFFFFF]">
      <div className="border-b border-[#E5E5E5] bg-[#F7F7F7]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
            Service Directory
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#171717]">
            Browse verified services
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#737373]">
            Search by service name, narrow down by trade category, city, or budget, and
            compare verified provider ratings.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171717]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Search & Filter Controls
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] hover:text-[#171717]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search service or provider..."
                className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#171717]"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              aria-label="Filter by location"
              className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
            >
              <option value="all">All Locations</option>
              {availableLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              aria-label="Filter by maximum price"
              className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
            >
              <option value="all">Any Price</option>
              <option value="500">Under ₹500</option>
              <option value="1000">Under ₹1,000</option>
              <option value="2000">Under ₹2,000</option>
              <option value="5000">Under ₹5,000</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort services"
              className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Provider Rating: Highest</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-sm text-[#737373]">
          <span>
            Showing <strong className="font-semibold text-[#171717]">{enrichedAndFiltered.length}</strong>{' '}
            available service{enrichedAndFiltered.length === 1 ? '' : 's'}
          </span>
        </div>

        {loading ? (
          <div className="mt-6 border border-[#E5E5E5] bg-[#F7F7F7] p-12 text-center text-sm text-[#737373]">
            Loading services...
          </div>
        ) : enrichedAndFiltered.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="No matching services found"
              description="Try broadening your search keywords or resetting the category, location, and price filters."
              action={
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
                >
                  Clear All Filters
                </button>
              }
            />
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enrichedAndFiltered.map(({ service, provider, category, rating, reviewCount }) => (
              <ServiceCard
                key={service.id}
                service={service}
                category={category}
                provider={provider}
                rating={rating}
                reviewCount={reviewCount}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
