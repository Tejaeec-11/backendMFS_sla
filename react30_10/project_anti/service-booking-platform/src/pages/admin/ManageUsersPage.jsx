import { useMemo, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { usePlatform } from '../../hooks/usePlatform';
import { formatDate } from '../../utils/formatters';

export function ManageUsersPage() {
  const { customers, bookings, updateUser, removeUser, showToast } = usePlatform();
  const [query, setQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const bookingCountByCustomer = useMemo(() => {
    const counts = new Map();
    bookings.forEach((b) => {
      counts.set(b.customerId, (counts.get(b.customerId) || 0) + 1);
    });
    return counts;
  }, [bookings]);

  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.location || '').toLowerCase().includes(q)
      );
    });
  }, [customers, query]);

  const handleToggleStatus = (customer) => {
    const nextStatus = customer.status === 'suspended' ? 'active' : 'suspended';
    updateUser(customer.id, { status: nextStatus });
    showToast(
      nextStatus === 'suspended'
        ? `${customer.name} suspended.`
        : `${customer.name} reactivated.`
    );
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    removeUser(deleteTarget.id);
    showToast(`${deleteTarget.name} removed.`);
    setDeleteTarget(null);
  };

  return (
    <DashboardLayout
      title="Manage Users"
      subtitle="View registered customers, inspect booking activity, and control account status."
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers by name, email, or city..."
            className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#171717]"
          />
        </div>
        <span className="text-xs text-[#737373]">
          {filteredCustomers.length} customer{filteredCustomers.length === 1 ? '' : 's'}
        </span>
      </div>

      {filteredCustomers.length === 0 ? (
        <EmptyState
          title="No customers found"
          description="Try clearing the search query to see all registered customers."
        />
      ) : (
        <div className="overflow-x-auto border border-[#E5E5E5] bg-[#FFFFFF]">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#E5E5E5] bg-[#F7F7F7] text-xs uppercase tracking-wider text-[#737373]">
              <tr>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Bookings</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-[#F7F7F7]">
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-[#171717]">{customer.name}</p>
                    <p className="text-xs text-[#737373]">{customer.email}</p>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#737373]">
                    {customer.location || '—'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#737373]">
                    {formatDate(customer.createdAt)}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-medium text-[#171717]">
                    {bookingCountByCustomer.get(customer.id) || 0}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={customer.status || 'active'} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(customer)}
                        className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                      >
                        {customer.status === 'suspended' ? 'Activate' : 'Suspend'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(customer)}
                        className="border border-[#E5E5E5] bg-[#FFFFFF] p-1.5 text-[#171717] hover:bg-[#F2F2F2]"
                        aria-label={`Remove ${customer.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove customer account?"
        message={`Are you sure you want to remove ${deleteTarget?.name}? This will permanently delete their user record.`}
        confirmLabel="Remove User"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
}
