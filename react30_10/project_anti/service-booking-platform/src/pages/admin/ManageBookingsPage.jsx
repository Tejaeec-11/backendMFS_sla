import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { usePlatform } from '../../hooks/usePlatform';
import { BOOKING_STATUS, BOOKING_STATUS_LABELS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

const STATUS_OPTIONS = Object.values(BOOKING_STATUS);

export function ManageBookingsPage() {
  const { bookings, services, users, updateBookingStatus, showToast } = usePlatform();
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');

  const serviceMap = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...bookings]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter((b) => (statusFilter === 'all' ? true : b.status === statusFilter))
      .filter((b) => {
        if (!q) return true;
        const serviceTitle = serviceMap.get(b.serviceId)?.title || '';
        const customerName = userMap.get(b.customerId)?.name || '';
        const providerName =
          userMap.get(b.providerId)?.businessName ||
          userMap.get(b.providerId)?.name ||
          '';
        return (
          b.id.toLowerCase().includes(q) ||
          serviceTitle.toLowerCase().includes(q) ||
          customerName.toLowerCase().includes(q) ||
          providerName.toLowerCase().includes(q)
        );
      });
  }, [bookings, statusFilter, query, serviceMap, userMap]);

  const handleStatusChange = (bookingId, nextStatus) => {
    updateBookingStatus(bookingId, nextStatus);
    showToast(`Booking ${bookingId} updated to ${BOOKING_STATUS_LABELS[nextStatus]}.`);
  };

  return (
    <DashboardLayout
      title="Manage Bookings"
      subtitle="Inspect all platform bookings and intervene on booking statuses when needed."
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, service, customer, or provider..."
            className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#171717]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter bookings by status"
          className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-sm outline-none focus:border-[#171717]"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {BOOKING_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      {filteredBookings.length === 0 ? (
        <EmptyState
          title="No bookings found"
          description="No booking records match the current search or status filter."
        />
      ) : (
        <div className="overflow-x-auto border border-[#E5E5E5] bg-[#FFFFFF]">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-[#E5E5E5] bg-[#F7F7F7] text-xs uppercase tracking-wider text-[#737373]">
              <tr>
                <th className="px-4 py-3 font-medium">Booking</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium">Schedule</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#F7F7F7]">
                  <td className="px-4 py-3.5 font-semibold text-[#171717]">{b.id}</td>
                  <td className="px-4 py-3.5 text-[#171717]">
                    {serviceMap.get(b.serviceId)?.title || 'Service'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#737373]">
                    {userMap.get(b.customerId)?.name || 'Customer'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#737373]">
                    {userMap.get(b.providerId)?.businessName ||
                      userMap.get(b.providerId)?.name ||
                      'Provider'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#737373]">
                    {formatDate(b.date)} · {b.timeSlot}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[#171717]">
                    {formatCurrency(b.price)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      aria-label={`Change status for ${b.id}`}
                      className="border border-[#E5E5E5] bg-[#FFFFFF] px-2.5 py-1 text-xs text-[#171717] outline-none focus:border-[#171717]"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {BOOKING_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
