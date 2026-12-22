import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, MessageSquarePlus, X } from 'lucide-react';
import { BookingTimeline } from '../../components/BookingTimeline';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { RatingStars } from '../../components/RatingStars';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { BOOKING_STATUS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { validateRequired } from '../../utils/validators';

const FILTER_TABS = [
  { key: 'all', label: 'All' },
  { key: BOOKING_STATUS.PENDING, label: 'Pending' },
  { key: BOOKING_STATUS.CONFIRMED, label: 'Confirmed' },
  { key: BOOKING_STATUS.IN_PROGRESS, label: 'In Progress' },
  { key: BOOKING_STATUS.COMPLETED, label: 'Completed' },
  { key: BOOKING_STATUS.CANCELLED, label: 'Cancelled' },
];

export function MyBookingsPage() {
  const { currentUser } = useAuth();
  const { bookings, services, users, reviews, updateBookingStatus, addReview, showToast } =
    usePlatform();

  const [statusFilter, setStatusFilter] = useState('all');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [reviewTarget, setReviewTarget] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const myBookings = useMemo(() => {
    return bookings
      .filter((b) => b.customerId === currentUser?.id)
      .filter((b) => (statusFilter === 'all' ? true : b.status === statusFilter))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [bookings, currentUser?.id, statusFilter]);

  const serviceMap = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);
  const reviewByBooking = useMemo(
    () => new Map(reviews.map((r) => [r.bookingId, r])),
    [reviews]
  );

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    updateBookingStatus(cancelTarget.id, BOOKING_STATUS.CANCELLED);
    showToast(`Booking ${cancelTarget.id} cancelled.`);
    setCancelTarget(null);
  };

  const openReviewModal = (booking) => {
    setReviewTarget(booking);
    setRating(5);
    setComment('');
    setReviewError('');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const err = validateRequired(comment, 'Review comment');
    if (err) {
      setReviewError(err);
      return;
    }

    addReview({
      bookingId: reviewTarget.id,
      serviceId: reviewTarget.serviceId,
      providerId: reviewTarget.providerId,
      customerId: currentUser.id,
      rating,
      comment: comment.trim(),
    });
    showToast('Thank you! Your review has been published.');
    setReviewTarget(null);
  };

  return (
    <DashboardLayout
      title="My Bookings"
      subtitle="Monitor live progress, cancel pending requests, or rate completed services."
      actions={
        <Link
          to="/services"
          className="bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
        >
          Book Another Service
        </Link>
      }
    >
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-4">
        {FILTER_TABS.map((tab) => {
          const active = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
                  : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#737373] hover:bg-[#F2F2F2] hover:text-[#171717]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {myBookings.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No bookings in this view"
            description="Switch status filters or browse available services to schedule a visit."
            action={
              <Link
                to="/services"
                className="bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
              >
                Explore Services
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {myBookings.map((booking) => {
            const service = serviceMap.get(booking.serviceId);
            const provider = userMap.get(booking.providerId);
            const existingReview = reviewByBooking.get(booking.id);

            return (
              <div
                key={booking.id}
                className="border border-[#E5E5E5] bg-[#FFFFFF] p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-5 md:flex-row md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-xs font-semibold text-[#171717]">
                        {booking.id}
                      </span>
                      <StatusBadge status={booking.status} />
                    </div>
                    <h2 className="mt-2.5 text-lg font-semibold text-[#171717]">
                      {service ? (
                        <Link
                          to={`/services/${service.id}`}
                          className="hover:underline underline-offset-4"
                        >
                          {service.title}
                        </Link>
                      ) : (
                        'Service Appointment'
                      )}
                    </h2>
                    <p className="mt-1 text-xs text-[#737373]">
                      Provider:{' '}
                      {provider ? (
                        <Link
                          to={`/providers/${provider.id}`}
                          className="font-medium text-[#171717] hover:underline underline-offset-4"
                        >
                          {provider.businessName || provider.name}
                        </Link>
                      ) : (
                        'Assigned Specialist'
                      )}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 md:items-end">
                    <span className="text-xl font-bold text-[#171717]">
                      {formatCurrency(booking.price)}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {booking.status === BOOKING_STATUS.PENDING && (
                        <button
                          type="button"
                          onClick={() => setCancelTarget(booking)}
                          className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                        >
                          Cancel Booking
                        </button>
                      )}
                      {booking.status === BOOKING_STATUS.COMPLETED && !existingReview && (
                        <button
                          type="button"
                          onClick={() => openReviewModal(booking)}
                          className="inline-flex items-center gap-1.5 bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF] hover:opacity-90"
                        >
                          <MessageSquarePlus className="h-3.5 w-3.5" />
                          <span>Leave Review</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 text-xs text-[#737373] sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#171717]" />
                    <span>
                      Scheduled: <strong className="text-[#171717]">{formatDate(booking.date)}</strong>{' '}
                      at <strong className="text-[#171717]">{booking.timeSlot}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#171717]" />
                    <span>{booking.address}</span>
                  </div>
                </div>

                {booking.notes && (
                  <p className="mt-3 border border-[#E5E5E5] bg-[#F7F7F7] px-3.5 py-2.5 text-xs text-[#737373]">
                    Note: {booking.notes}
                  </p>
                )}

                <div className="mt-5">
                  <BookingTimeline status={booking.status} />
                </div>

                {existingReview && (
                  <div className="mt-5 border-t border-[#E5E5E5] pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                        Your Review
                      </span>
                      <RatingStars rating={existingReview.rating} />
                    </div>
                    <p className="mt-1.5 text-xs text-[#171717]">{existingReview.comment}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel Confirmation */}
      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel pending booking?"
        message={`Are you sure you want to cancel booking ${cancelTarget?.id}? This action cannot be undone.`}
        confirmLabel="Cancel Booking"
        cancelLabel="Keep Booking"
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />

      {/* Review Modal */}
      {reviewTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/30 px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md border border-[#E5E5E5] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
              <div>
                <h3 className="text-base font-semibold text-[#171717]">
                  Rate Your Experience
                </h3>
                <p className="text-xs text-[#737373]">
                  Booking {reviewTarget.id} ·{' '}
                  {serviceMap.get(reviewTarget.serviceId)?.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewTarget(null)}
                className="p-1 text-[#737373] hover:text-[#171717]"
                aria-label="Close review modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="mt-5 space-y-4">
              <div>
                <span className="block text-xs font-medium text-[#171717]">Select Rating</span>
                <div className="mt-2">
                  <RatingStars
                    rating={rating}
                    interactive
                    onChange={setRating}
                    size="lg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-xs font-medium text-[#171717]">
                  Written Review
                </label>
                <textarea
                  id="review-comment"
                  rows="3"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share punctuality, quality of workmanship, and communication..."
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
                {reviewError && <p className="mt-1 text-xs text-[#171717]">{reviewError}</p>}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewTarget(null)}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] hover:bg-[#F2F2F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF] hover:opacity-90"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
