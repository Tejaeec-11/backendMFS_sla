export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDate(dateString) {
  if (!dateString) return '—';
  const parsed = new Date(dateString.includes('T') ? dateString : `${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function generateBookingCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `BK-${num}`;
}

export function getProviderStats(providerId, reviews = [], services = []) {
  const providerReviews = reviews.filter((r) => r.providerId === providerId);
  const reviewCount = providerReviews.length;
  const averageRating =
    reviewCount > 0
      ? Number(
          (
            providerReviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) /
            reviewCount
          ).toFixed(1)
        )
      : 0;
  const providerServices = services.filter((s) => s.providerId === providerId && s.isActive);
  const startingPrice =
    providerServices.length > 0
      ? Math.min(...providerServices.map((s) => Number(s.price || 0)))
      : 0;

  return {
    averageRating,
    reviewCount,
    serviceCount: providerServices.length,
    startingPrice,
  };
}
