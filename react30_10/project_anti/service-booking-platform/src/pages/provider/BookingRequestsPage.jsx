import { useMemo, useState } from 'react';
import { Calendar, MapPin, Phone } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { BOOKING_STATUS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

const TABS = [
  { key: 'all', label: 'All' },
  { key: BOOKING_STATUS.PENDING, label: 'Pending' },
  { key: BOOKING_STATUS.CONFIRMED, label: 'Confirmed' },
  { key: BOOKING_STATUS.IN_PROGRESS, label: 'In Progress' },
  { key: BOOKING_STATUS.COMPLETED, label: 'Completed' },
  { key: BOOKING_STATUS.REJECTED, label: 'Rejected' },
];

export function BookingRequestsPage() {
  const { currentUser } = useAuth();
  const { bookings, services, users, updateBookingStatus, showToast } = usePlatform();
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredBookings = useMemo(() => {
    return bookings
      .filter((b) => b.providerId === currentUser?.id)
      .filter((b) => (statusFilter === 'all' ? true : b.status === statusFilter))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [bookings, currentUser?.id, statusFilter]);

  const serviceMap = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);

  const handleStatusChange = (bookingId, nextStatus, toastText) => {
    updateBookingStatus(bookingId, nextStatus);
    showToast(toastText);
  };

  return (
    <DashboardLayout
      title="Booking Requests"
      subtitle="Accept or decline new customer requests and update appointment progress."
    >
      <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-4">
        {TABS.map((tab) => {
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

      {filteredBookings.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No bookings in this status"
            description="Incoming customer bookings and historical jobs matching this filter appear here."
          />
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filteredBookings.map((booking) => {
            const service = serviceMap.get(booking.serviceId);
            const customer = userMap.get(booking.customerId);

            return (
              <div key={booking.id} className="border border-[#E5E5E5] bg-[#FFFFFF] p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-4 md:flex-row md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-xs font-semibold text-[#171717]">
                        {booking.id}
                      </span>
                      <StatusBadge status={booking.status} />
                    </div>
                    <h2 className="mt-2.5 text-lg font-semibold text-[#171717]">
                      {service?.title || 'Service Request'}
                    </h2>
                    <p className="mt-1 text-xs text-[#737373]">
                      Requested by{' '}
                      <strong className="font-medium text-[#171717]">
                        {customer?.name || 'Customer'}
                      </strong>
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 md:items-end">
                    <span className="text-xl font-bold text-[#171717]">
                      {formatCurrency(booking.price)}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {booking.status === BOOKING_STATUS.PENDING && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(
                                booking.id,
                                BOOKING_STATUS.CONFIRMED,
                                `Booking ${booking.id} confirmed.`
                              )
                            }
                            className="bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                          >
                            Accept Request
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(
                                booking.id,
                                BOOKING_STATUS.REJECTED,
                                `Booking ${booking.id} rejected.`
                              )
                            }
                            className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {booking.status === BOOKING_STATUS.CONFIRMED && (
                        <button
                          type="button"
                          onClick={() =>
                            handleStatusChange(
                              booking.id,
                              BOOKING_STATUS.IN_PROGRESS,
                              `Booking ${booking.id} marked In Progress.`
                            )
                          }
                          className="bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                        >
                          Start Job (In Progress)
                        </button>
                      )}

                      {booking.status === BOOKING_STATUS.IN_PROGRESS && (
                        <button
                          type="button"
                          onClick={() =>
                            handleStatusChange(
                              booking.id,
                              BOOKING_STATUS.COMPLETED,
                              `Booking ${booking.id} completed.`
                            )
                          }
                          className="bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                        >
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 text-xs text-[#737373] sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#171717]" />
                    <span>
                      {formatDate(booking.date)} · {booking.timeSlot}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#171717]" />
                    <span>{booking.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#171717]" />
                    <span>{customer?.phone || 'On file'}</span>
                  </div>
                </div>

                {booking.notes && (
                  <p className="mt-3 border border-[#E5E5E5] bg-[#F7F7F7] px-3.5 py-2.5 text-xs text-[#737373]">
                    Customer Note: {booking.notes}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
