import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CategoryIcon } from '../../components/CategoryIcon';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { usePlatform } from '../../hooks/usePlatform';
import { BOOKING_STATUS, PROVIDER_APPROVAL } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { validateRequired } from '../../utils/validators';

const ICON_OPTIONS = [
  'Zap',
  'Wrench',
  'Wind',
  'Sparkles',
  'Paintbrush',
  'Hammer',
  'Settings',
  'Briefcase',
];

export function AdminDashboard() {
  const {
    customers,
    providers,
    services,
    bookings,
    categories,
    users,
    updateProviderApproval,
    saveCategory,
    removeCategory,
    showToast,
  } = usePlatform();

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCatId, setEditingCatId] = useState(null);
  const [catForm, setCatForm] = useState({ name: '', description: '', icon: 'Briefcase' });
  const [catErrors, setCatErrors] = useState({});
  const [deleteCatTarget, setDeleteCatTarget] = useState(null);

  const metrics = useMemo(() => {
    const pendingBookings = bookings.filter(
      (b) => b.status === BOOKING_STATUS.PENDING
    ).length;
    const completedList = bookings.filter(
      (b) => b.status === BOOKING_STATUS.COMPLETED
    );
    const completedRevenue = completedList.reduce(
      (sum, b) => sum + Number(b.price || 0),
      0
    );
    const totalBookingValue = bookings
      .filter(
        (b) =>
          b.status !== BOOKING_STATUS.CANCELLED && b.status !== BOOKING_STATUS.REJECTED
      )
      .reduce((sum, b) => sum + Number(b.price || 0), 0);

    return {
      totalCustomers: customers.length,
      totalProviders: providers.length,
      totalServices: services.length,
      totalBookings: bookings.length,
      pendingBookings,
      completedBookings: completedList.length,
      completedRevenue,
      totalBookingValue,
    };
  }, [customers, providers, services, bookings]);

  const pendingProviders = useMemo(
    () => providers.filter((p) => p.approvalStatus === PROVIDER_APPROVAL.PENDING),
    [providers]
  );

  const recentBookings = useMemo(
    () =>
      [...bookings]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    [bookings]
  );

  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);
  const serviceMap = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);

  const openCreateCat = () => {
    setEditingCatId(null);
    setCatForm({ name: '', description: '', icon: 'Briefcase' });
    setCatErrors({});
    setCatModalOpen(true);
  };

  const openEditCat = (cat) => {
    setEditingCatId(cat.id);
    setCatForm({
      name: cat.name,
      description: cat.description,
      icon: cat.icon || 'Briefcase',
    });
    setCatErrors({});
    setCatModalOpen(true);
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateRequired(catForm.name, 'Category name'),
      description: validateRequired(catForm.description, 'Description'),
    };
    setCatErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    saveCategory({
      ...(editingCatId ? { id: editingCatId } : {}),
      name: catForm.name.trim(),
      description: catForm.description.trim(),
      icon: catForm.icon,
    });
    showToast(editingCatId ? 'Category updated.' : 'Category created.');
    setCatModalOpen(false);
  };

  const handleConfirmDeleteCategory = () => {
    if (!deleteCatTarget) return;
    removeCategory(deleteCatTarget.id);
    showToast('Category deleted.');
    setDeleteCatTarget(null);
  };

  const handleApproval = (providerId, status) => {
    updateProviderApproval(providerId, status);
    showToast(
      status === PROVIDER_APPROVAL.APPROVED
        ? 'Provider approved.'
        : 'Provider application rejected.'
    );
  };

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Platform-wide oversight for users, service providers, categories, and bookings."
      actions={
        <Link
          to="/admin/providers"
          className="border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#F2F2F2]"
        >
          Review Providers ({pendingProviders.length})
        </Link>
      }
    >
      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Registered Customers"
          value={metrics.totalCustomers}
          icon={Users}
        />
        <StatCard
          label="Service Providers"
          value={metrics.totalProviders}
          helper={`${pendingProviders.length} awaiting approval`}
          icon={ShieldCheck}
        />
        <StatCard
          label="Available Services"
          value={metrics.totalServices}
          icon={Briefcase}
        />
        <StatCard
          label="Total Bookings"
          value={metrics.totalBookings}
          helper={`${formatCurrency(metrics.totalBookingValue)} gross booking value`}
          icon={CalendarCheck}
        />
        <StatCard
          label="Pending Bookings"
          value={metrics.pendingBookings}
          icon={Clock}
        />
        <StatCard
          label="Completed Bookings"
          value={metrics.completedBookings}
          helper={`${formatCurrency(metrics.completedRevenue)} completed revenue`}
          icon={CheckCircle2}
        />
      </div>

      {/* Pending Provider Approvals */}
      {pendingProviders.length > 0 && (
        <section className="mt-10 border border-[#E5E5E5] bg-[#F7F7F7] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#171717]">
                Pending Provider Approvals ({pendingProviders.length})
              </h2>
              <p className="text-xs text-[#737373]">
                Approve verified businesses to publish their services to customers.
              </p>
            </div>
            <Link
              to="/admin/providers"
              className="text-xs font-medium text-[#171717] underline underline-offset-4"
            >
              View all providers
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {pendingProviders.map((prov) => (
              <div
                key={prov.id}
                className="flex flex-col justify-between gap-4 border border-[#E5E5E5] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#171717]">
                    {prov.businessName || prov.name}
                  </h3>
                  <p className="text-xs text-[#737373]">
                    {prov.name} · {prov.specialty} · {prov.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleApproval(prov.id, PROVIDER_APPROVAL.APPROVED)}
                    className="bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApproval(prov.id, PROVIDER_APPROVAL.REJECTED)}
                    className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Manage Service Categories */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#171717]">
              Manage Service Categories ({categories.length})
            </h2>
            <p className="text-xs text-[#737373]">
              Add, edit, or retire service categories across the marketplace.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateCat}
            className="inline-flex items-center gap-1.5 bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#FFFFFF]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Category</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between border border-[#E5E5E5] bg-[#FFFFFF] p-4"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E5E5E5] bg-[#F7F7F7]">
                  <CategoryIcon name={cat.icon} className="h-4 w-4 text-[#171717]" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#171717]">{cat.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#737373]">
                    {cat.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-[#E5E5E5] pt-3">
                <button
                  type="button"
                  onClick={() => openEditCat(cat)}
                  className="inline-flex items-center gap-1 border border-[#E5E5E5] px-2.5 py-1 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                >
                  <Pencil className="h-3 w-3" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteCatTarget(cat)}
                  className="inline-flex items-center gap-1 border border-[#E5E5E5] px-2.5 py-1 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Bookings Table */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#171717]">Recent Platform Bookings</h2>
          <Link
            to="/admin/bookings"
            className="text-sm font-medium text-[#171717] underline underline-offset-4"
          >
            Manage all bookings
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto border border-[#E5E5E5] bg-[#FFFFFF]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E5E5E5] bg-[#F7F7F7] text-xs uppercase tracking-wider text-[#737373]">
              <tr>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {recentBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#F7F7F7]">
                  <td className="px-4 py-3 font-medium text-[#171717]">{b.id}</td>
                  <td className="px-4 py-3 text-[#171717]">
                    {serviceMap.get(b.serviceId)?.title || 'Service'}
                  </td>
                  <td className="px-4 py-3 text-[#737373]">
                    {userMap.get(b.customerId)?.name || 'Customer'}
                  </td>
                  <td className="px-4 py-3 text-[#737373]">
                    {userMap.get(b.providerId)?.businessName ||
                      userMap.get(b.providerId)?.name ||
                      'Provider'}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#737373]">
                    {formatDate(b.date)}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#171717]">
                    {formatCurrency(b.price)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={b.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Category Modal */}
      {catModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/30 px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md border border-[#E5E5E5] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
              <h3 className="text-base font-semibold text-[#171717]">
                {editingCatId ? 'Edit Category' : 'Add Service Category'}
              </h3>
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="p-1 text-[#737373] hover:text-[#171717]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="mt-5 space-y-4">
              <div>
                <label htmlFor="cat-name" className="block text-xs font-medium text-[#171717]">
                  Category Name
                </label>
                <input
                  id="cat-name"
                  type="text"
                  value={catForm.name}
                  onChange={(e) => setCatForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Locksmiths"
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
                {catErrors.name && (
                  <p className="mt-1 text-xs text-[#171717]">{catErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="cat-icon" className="block text-xs font-medium text-[#171717]">
                  Icon
                </label>
                <select
                  id="cat-icon"
                  value={catForm.icon}
                  onChange={(e) => setCatForm((p) => ({ ...p, icon: e.target.value }))}
                  className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
                >
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cat-desc" className="block text-xs font-medium text-[#171717]">
                  Description
                </label>
                <textarea
                  id="cat-desc"
                  rows="3"
                  value={catForm.description}
                  onChange={(e) =>
                    setCatForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
                {catErrors.description && (
                  <p className="mt-1 text-xs text-[#171717]">{catErrors.description}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] hover:bg-[#F2F2F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
                >
                  {editingCatId ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteCatTarget)}
        title="Delete category?"
        message={`Are you sure you want to remove the "${deleteCatTarget?.name}" category?`}
        confirmLabel="Delete Category"
        onConfirm={handleConfirmDeleteCategory}
        onCancel={() => setDeleteCatTarget(null)}
      />
    </DashboardLayout>
  );
}
