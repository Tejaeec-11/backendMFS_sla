import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { usePlatform } from '../../hooks/usePlatform';
import { PROVIDER_APPROVAL } from '../../utils/constants';
import { getProviderStats } from '../../utils/formatters';

const TABS = [
  { key: 'all', label: 'All Providers' },
  { key: PROVIDER_APPROVAL.PENDING, label: 'Pending Approval' },
  { key: PROVIDER_APPROVAL.APPROVED, label: 'Approved' },
  { key: PROVIDER_APPROVAL.REJECTED, label: 'Rejected' },
];

export function ManageProvidersPage() {
  const {
    providers,
    services,
    reviews,
    updateProviderApproval,
    updateUser,
    showToast,
  } = usePlatform();

  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filteredProviders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return providers
      .filter((p) => (filter === 'all' ? true : p.approvalStatus === filter))
      .filter((p) => {
        if (!q) return true;
        return (
          (p.businessName || '').toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          (p.specialty || '').toLowerCase().includes(q) ||
          (p.location || '').toLowerCase().includes(q)
        );
      });
  }, [providers, filter, query]);

  const handleApproval = (provider, status) => {
    updateProviderApproval(provider.id, status);
    showToast(
      status === PROVIDER_APPROVAL.APPROVED
        ? `${provider.businessName || provider.name} approved.`
        : `${provider.businessName || provider.name} rejected.`
    );
  };

  const handleToggleAccountStatus = (provider) => {
    const next = provider.status === 'suspended' ? 'active' : 'suspended';
    updateUser(provider.id, { status: next });
    showToast(
      next === 'suspended'
        ? `${provider.businessName || provider.name} suspended.`
        : `${provider.businessName || provider.name} activated.`
    );
  };

  return (
    <DashboardLayout
      title="Manage Providers"
      subtitle="Approve new service provider applications and manage active vendor accounts."
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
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

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search providers..."
            className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#171717]"
          />
        </div>
      </div>

      {filteredProviders.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No providers match this view"
            description="Adjust the status filter or search query to inspect other providers."
          />
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-[#E5E5E5] bg-[#FFFFFF]">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#E5E5E5] bg-[#F7F7F7] text-xs uppercase tracking-wider text-[#737373]">
              <tr>
                <th className="px-4 py-3 font-medium">Business / Owner</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Services</th>
                <th className="px-4 py-3 font-medium">Rating</th>
                <th className="px-4 py-3 font-medium">Approval</th>
                <th className="px-4 py-3 font-medium">Account</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {filteredProviders.map((prov) => {
                const stats = getProviderStats(prov.id, reviews, services);
                return (
                  <tr key={prov.id} className="hover:bg-[#F7F7F7]">
                    <td className="px-4 py-3.5">
                      <Link
                        to={`/providers/${prov.id}`}
                        className="font-semibold text-[#171717] hover:underline underline-offset-4"
                      >
                        {prov.businessName || prov.name}
                      </Link>
                      <p className="text-xs text-[#737373]">
                        {prov.name} · {prov.specialty}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#737373]">
                      {prov.location}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#171717]">
                      {stats.serviceCount}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#171717]">
                      {stats.averageRating > 0
                        ? `${stats.averageRating.toFixed(1)} (${stats.reviewCount})`
                        : 'New'}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={prov.approvalStatus} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={prov.status || 'active'} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex flex-wrap justify-end gap-2">
                        {prov.approvalStatus !== PROVIDER_APPROVAL.APPROVED && (
                          <button
                            type="button"
                            onClick={() =>
                              handleApproval(prov, PROVIDER_APPROVAL.APPROVED)
                            }
                            className="bg-[#171717] px-3 py-1 text-xs font-medium text-[#FFFFFF]"
                          >
                            Approve
                          </button>
                        )}
                        {prov.approvalStatus !== PROVIDER_APPROVAL.REJECTED && (
                          <button
                            type="button"
                            onClick={() =>
                              handleApproval(prov, PROVIDER_APPROVAL.REJECTED)
                            }
                            className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                          >
                            Reject
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleAccountStatus(prov)}
                          className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717] hover:bg-[#F2F2F2]"
                        >
                          {prov.status === 'suspended' ? 'Activate' : 'Suspend'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
