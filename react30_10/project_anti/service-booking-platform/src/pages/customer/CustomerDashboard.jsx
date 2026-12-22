import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, Star } from 'lucide-react';
import { BookingTimeline } from '../../components/BookingTimeline';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { BOOKING_STATUS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function CustomerDashboard() {
  const { currentUser } = useAuth();
  const { bookings, services, users, reviews } = usePlatform();

  const myBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.customerId === currentUser?.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [bookings, currentUser?.id]
  );

  const myReviewsCount = useMemo(
    () => reviews.filter((r) => r.customerId === currentUser?.id).length,
    [reviews, currentUser?.id]
  );

  const stats = useMemo(() => {
    const active = myBookings.filter((b) =>
      [
        BOOKING_STATUS.PENDING,
        BOOKING_STATUS.CONFIRMED,
        BOOKING_STATUS.IN_PROGRESS,
      ].includes(b.status)
    ).length;
    const completedList = myBookings.filter((b) => b.status === BOOKING_STATUS.COMPLETED);
    const spent = completedList.reduce((sum, item) => sum + Number(item.price || 0), 0);
    return {
      total: myBookings.length,
      active,
      completed: completedList.length,
      spent,
      reviews: myReviewsCount,
    };
  }, [myBookings, myReviewsCount]);

  const serviceMap = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);

  const recentBookings = useMemo(() => myBookings.slice(0, 3), [myBookings]);

  return (
    <DashboardLayout
      title="Customer Dashboard"
      subtitle={`Welcome back, ${currentUser?.name}. Track upcoming visits and booking history.`}
      actions={
        <Link
          to="/services"
          className="inline-flex items-center gap-2 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
        >
          <span>Book a Service</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Bookings" value={stats.total} icon={CalendarCheck} />
        <StatCard label="Active / Upcoming" value={stats.active} icon={Clock} />
        <StatCard
          label="Completed Visits"
          value={stats.completed}
          helper={`${formatCurrency(stats.spent)} total spent`}
          icon={CheckCircle2}
        />
        <StatCard label="Reviews Submitted" value={stats.reviews} icon={Star} />
      </div>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#171717]">Recent Booking Activity</h2>
          <Link
            to="/customer/bookings"
            className="text-sm font-medium text-[#171717] underline underline-offset-4"
          >
            View all bookings
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No bookings yet"
              description="Explore verified home service providers and schedule your first appointment."
              action={
                <Link
                  to="/services"
                  className="bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
                >
                  Browse Services
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {recentBookings.map((booking) => {
              const service = serviceMap.get(booking.serviceId);
              const provider = userMap.get(booking.providerId);
              return (
                <div
                  key={booking.id}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-semibold text-[#737373]">
                          {booking.id}
                        </span>
                        <StatusBadge status={booking.status} />
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-[#171717]">
                        {service?.title || 'Service Appointment'}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#737373]">
                        {provider?.businessName || provider?.name} · {formatDate(booking.date)} at{' '}
                        {booking.timeSlot}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-bold text-[#171717]">
                        {formatCurrency(booking.price)}
                      </span>
                      <Link
                        to="/customer/bookings"
                        className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                      >
                        Manage
                      </Link>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-[#E5E5E5] pt-4">
                    <BookingTimeline status={booking.status} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
