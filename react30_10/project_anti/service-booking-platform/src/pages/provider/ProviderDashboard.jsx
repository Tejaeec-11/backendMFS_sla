import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Plus,
  Star,
} from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { RatingStars } from '../../components/RatingStars';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { BOOKING_STATUS, PROVIDER_APPROVAL } from '../../utils/constants';
import { formatCurrency, formatDate, getProviderStats } from '../../utils/formatters';

export function ProviderDashboard() {
  const { currentUser } = useAuth();
  const { services, bookings, users, reviews, updateBookingStatus, showToast } =
    usePlatform();

  const myServices = useMemo(
    () => services.filter((s) => s.providerId === currentUser?.id),
    [services, currentUser?.id]
  );

  const myBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.providerId === currentUser?.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [bookings, currentUser?.id]
  );

  const myReviews = useMemo(() => {
    const userMap = new Map(users.map((u) => [u.id, u]));
    const serviceMap = new Map(services.map((s) => [s.id, s]));
    return reviews
      .filter((r) => r.providerId === currentUser?.id)
      .map((r) => ({
        ...r,
        customer: userMap.get(r.customerId),
        service: serviceMap.get(r.serviceId),
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [reviews, users, services, currentUser?.id]);

  const stats = useMemo(() => {
    const providerStats = getProviderStats(currentUser?.id, reviews, services);
    const pendingCount = myBookings.filter(
      (b) => b.status === BOOKING_STATUS.PENDING
    ).length;
    const completedBookings = myBookings.filter(
      (b) => b.status === BOOKING_STATUS.COMPLETED
    );
    const earnings = completedBookings.reduce(
      (sum, item) => sum + Number(item.price || 0),
      0
    );
    return {
      activeServices: myServices.filter((s) => s.isActive).length,
      pendingCount,
      completedCount: completedBookings.length,
      earnings,
      rating: providerStats.averageRating,
      reviewCount: providerStats.reviewCount,
    };
  }, [currentUser?.id, reviews, services, myBookings, myServices]);

  const serviceMap = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);

  const recentRequests = useMemo(() => myBookings.slice(0, 5), [myBookings]);

  const handleDecision = (bookingId, status) => {
    updateBookingStatus(bookingId, status);
    showToast(
      status === BOOKING_STATUS.CONFIRMED
        ? `Booking ${bookingId} accepted.`
        : `Booking ${bookingId} declined.`
    );
  };

  return (
    <DashboardLayout
      title="Provider Dashboard"
      subtitle={`${currentUser?.businessName || currentUser?.name} · ${currentUser?.specialty || 'Service Provider'}`}
      actions={
        <Link
          to="/provider/services"
          className="inline-flex items-center gap-2 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </Link>
      }
    >
      {currentUser?.approvalStatus !== PROVIDER_APPROVAL.APPROVED && (
        <div className="mb-6 flex flex-col justify-between gap-3 border border-[#171717] bg-[#F7F7F7] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#171717]">
              Account Approval: {currentUser?.approvalStatus}
            </p>
            <p className="mt-0.5 text-xs text-[#737373]">
              {currentUser?.approvalStatus === PROVIDER_APPROVAL.PENDING
                ? 'Your registration is awaiting admin verification. You can prepare services and profile details in the meantime.'
                : 'Your provider application was declined. Update your profile settings and contact an administrator.'}
            </p>
          </div>
          <Link
            to="/settings"
            className="shrink-0 border border-[#171717] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
          >
            Edit Profile
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Services"
          value={stats.activeServices}
          helper={`${myServices.length} total listed`}
          icon={Briefcase}
        />
        <StatCard
          label="Pending Requests"
          value={stats.pendingCount}
          helper="Awaiting response"
          icon={CalendarCheck}
        />
        <StatCard
          label="Completed Jobs"
          value={stats.completedCount}
          helper={`${formatCurrency(stats.earnings)} earned`}
          icon={CheckCircle2}
        />
        <StatCard
          label="Average Rating"
          value={stats.rating > 0 ? stats.rating.toFixed(1) : 'New'}
          helper={`${stats.reviewCount} customer review${stats.reviewCount === 1 ? '' : 's'}`}
          icon={Star}
        />
      </div>

      {/* Recent Booking Requests */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#171717]">
            Incoming & Recent Bookings
          </h2>
          <Link
            to="/provider/bookings"
            className="text-sm font-medium text-[#171717] underline underline-offset-4"
          >
            Manage all bookings
          </Link>
        </div>

        {recentRequests.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No booking requests yet"
              description="Once customers book your listed services, incoming appointments will appear here."
            />
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto border border-[#E5E5E5] bg-[#FFFFFF]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E5E5E5] bg-[#F7F7F7] text-xs uppercase tracking-wider text-[#737373]">
                <tr>
                  <th className="px-4 py-3 font-medium">Booking</th>
                  <th className="px-4 py-3 font-medium">Service</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Schedule</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {recentRequests.map((booking) => {
                  const service = serviceMap.get(booking.serviceId);
                  const customer = userMap.get(booking.customerId);
                  return (
                    <tr key={booking.id} className="hover:bg-[#F7F7F7]">
                      <td className="px-4 py-3.5 font-medium text-[#171717]">
                        {booking.id}
                      </td>
                      <td className="px-4 py-3.5 text-[#171717]">
                        {service?.title || 'Service'}
                      </td>
                      <td className="px-4 py-3.5 text-[#737373]">
                        {customer?.name || 'Customer'}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#737373]">
                        {formatDate(booking.date)} · {booking.timeSlot}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={booking.status} />
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {booking.status === BOOKING_STATUS.PENDING ? (
                          <div className="inline-flex gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleDecision(booking.id, BOOKING_STATUS.CONFIRMED)
                              }
                              className="bg-[#171717] px-3 py-1 text-xs font-medium text-[#FFFFFF]"
                            >
                              Accept
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDecision(booking.id, BOOKING_STATUS.REJECTED)
                              }
                              className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <Link
                            to="/provider/bookings"
                            className="text-xs font-medium text-[#171717] underline underline-offset-4"
                          >
                            View
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Customer Reviews */}
      <section className="mt-10 border-t border-[#E5E5E5] pt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#171717]">Customer Reviews</h2>
          <Link
            to={`/providers/${currentUser?.id}`}
            className="text-xs font-medium text-[#171717] underline underline-offset-4"
          >
            View public profile
          </Link>
        </div>

        {myReviews.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No customer reviews yet"
              description="Customer ratings and written feedback appear here after completed jobs."
            />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {myReviews.map((rev) => (
              <div key={rev.id} className="border border-[#E5E5E5] bg-[#F7F7F7] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#171717]">
                    {rev.customer?.name || 'Customer'}
                  </span>
                  <span className="text-xs text-[#737373]">
                    {formatDate(rev.createdAt)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-3">
                  <RatingStars rating={rev.rating} />
                  {rev.service && (
                    <span className="text-xs text-[#737373]">{rev.service.title}</span>
                  )}
                </div>
                <p className="mt-2.5 text-sm text-[#737373]">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
