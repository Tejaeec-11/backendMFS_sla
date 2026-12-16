import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { LOCATIONS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';
import { validatePrice, validateRequired } from '../../utils/validators';

const INITIAL_FORM = {
  title: '',
  categoryId: '',
  description: '',
  price: '',
  duration: '90 mins',
  location: LOCATIONS[0],
  includedText: '',
  isActive: true,
};

export function ManageServicesPage() {
  const { currentUser } = useAuth();
  const { services, categories, saveService, removeService, showToast } = usePlatform();

  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const myServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services
      .filter((s) => s.providerId === currentUser?.id)
      .filter((s) => {
        if (!q) return true;
        const catName = categoryMap.get(s.categoryId)?.name || '';
        return (
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          catName.toLowerCase().includes(q)
        );
      });
  }, [services, currentUser?.id, query, categoryMap]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      ...INITIAL_FORM,
      categoryId: categories[0]?.id || '',
      location: currentUser?.location || LOCATIONS[0],
    });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (service) => {
    setEditingId(service.id);
    setForm({
      title: service.title,
      categoryId: service.categoryId,
      description: service.description,
      price: String(service.price),
      duration: service.duration,
      location: service.location,
      includedText: (service.included || []).join('\n'),
      isActive: service.isActive,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {
      title: validateRequired(form.title, 'Service title'),
      categoryId: validateRequired(form.categoryId, 'Category'),
      description: validateRequired(form.description, 'Description'),
      price: validatePrice(form.price),
      duration: validateRequired(form.duration, 'Estimated duration'),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const included = form.includedText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    saveService({
      ...(editingId ? { id: editingId } : {}),
      providerId: currentUser.id,
      categoryId: form.categoryId,
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      duration: form.duration.trim(),
      location: form.location,
      included,
      isActive: form.isActive,
    });

    showToast(editingId ? 'Service updated.' : 'New service created.');
    setModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    removeService(deleteTarget.id);
    showToast('Service deleted.');
    setDeleteTarget(null);
  };

  const handleToggleActive = (service) => {
    saveService({ ...service, isActive: !service.isActive });
    showToast(service.isActive ? 'Service paused.' : 'Service activated.');
  };

  return (
    <DashboardLayout
      title="Manage Services"
      subtitle="Create, price, edit, and organize the services you offer to customers."
      actions={
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Service</span>
        </button>
      }
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter your services..."
            className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#171717]"
          />
        </div>
        <span className="text-xs text-[#737373]">
          {myServices.length} service{myServices.length === 1 ? '' : 's'}
        </span>
      </div>

      {myServices.length === 0 ? (
        <EmptyState
          title="No services found"
          description="Create your first service listing with clear pricing and scope so customers can book."
          action={
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
            >
              Add New Service
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {myServices.map((service) => {
            const cat = categoryMap.get(service.categoryId);
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between border border-[#E5E5E5] bg-[#FFFFFF] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-xs font-medium text-[#737373]">
                      {cat?.name || 'Category'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleActive(service)}
                      className={`border px-2.5 py-0.5 text-xs font-medium ${
                        service.isActive
                          ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
                          : 'border-[#E5E5E5] bg-[#F7F7F7] text-[#737373]'
                      }`}
                    >
                      {service.isActive ? 'Active' : 'Paused'}
                    </button>
                  </div>

                  <h2 className="mt-3 text-base font-semibold text-[#171717]">
                    {service.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#737373]">{service.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E5] pt-4">
                  <div>
                    <span className="text-lg font-bold text-[#171717]">
                      {formatCurrency(service.price)}
                    </span>
                    <span className="ml-2 text-xs text-[#737373]">
                      · {service.duration} · {service.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(service)}
                      className="inline-flex items-center gap-1 border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(service)}
                      className="inline-flex items-center gap-1 border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Service Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/30 px-4 py-6"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-[#E5E5E5] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
              <h3 className="text-base font-semibold text-[#171717]">
                {editingId ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#737373] hover:text-[#171717]"
                aria-label="Close service modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label htmlFor="srv-title" className="block text-xs font-medium text-[#171717]">
                  Service Title
                </label>
                <input
                  id="srv-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Circuit Breaker Replacement"
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
                {errors.title && <p className="mt-1 text-xs text-[#171717]">{errors.title}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="srv-cat" className="block text-xs font-medium text-[#171717]">
                    Category
                  </label>
                  <select
                    id="srv-cat"
                    value={form.categoryId}
                    onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value }))}
                    className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.categoryId}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="srv-loc" className="block text-xs font-medium text-[#171717]">
                    Service City
                  </label>
                  <select
                    id="srv-loc"
                    value={form.location}
                    onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                    className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-sm outline-none focus:border-[#171717]"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="srv-price" className="block text-xs font-medium text-[#171717]">
                    Price (INR)
                  </label>
                  <input
                    id="srv-price"
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                    placeholder="499"
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.price && <p className="mt-1 text-xs text-[#171717]">{errors.price}</p>}
                </div>

                <div>
                  <label htmlFor="srv-dur" className="block text-xs font-medium text-[#171717]">
                    Estimated Duration
                  </label>
                  <input
                    id="srv-dur"
                    type="text"
                    value={form.duration}
                    onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                    placeholder="90 mins"
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.duration && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.duration}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="srv-desc" className="block text-xs font-medium text-[#171717]">
                  Description
                </label>
                <textarea
                  id="srv-desc"
                  rows="3"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Explain the scope of work, diagnostic steps, and deliverables..."
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[#171717]">{errors.description}</p>
                )}
              </div>

              <div>
                <label htmlFor="srv-inc" className="block text-xs font-medium text-[#171717]">
                  What Is Included (one item per line)
                </label>
                <textarea
                  id="srv-inc"
                  rows="3"
                  value={form.includedText}
                  onChange={(e) => setForm((p) => ({ ...p, includedText: e.target.value }))}
                  placeholder={'Full inspection\nSafety report\nPost-work cleanup'}
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#E5E5E5] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] hover:bg-[#F2F2F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#171717] px-5 py-2 text-sm font-medium text-[#FFFFFF] hover:opacity-90"
                >
                  {editingId ? 'Save Changes' : 'Publish Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete service?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? Existing bookings referencing this service will retain their record.`}
        confirmLabel="Delete Service"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
}
