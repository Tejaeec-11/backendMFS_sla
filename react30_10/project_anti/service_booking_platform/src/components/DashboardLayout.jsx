import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CalendarCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { ROLES } from '../utils/constants';
import { getInitials } from '../utils/formatters';

function getSidebarItems(role) {
  if (role === ROLES.ADMIN) {
    return [
      { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
      { to: '/admin/users', label: 'Manage Users', icon: Users },
      { to: '/admin/providers', label: 'Manage Providers', icon: ShieldCheck },
      { to: '/admin/bookings', label: 'Manage Bookings', icon: CalendarCheck },
      { to: '/settings', label: 'Profile Settings', icon: Settings },
    ];
  }
  if (role === ROLES.PROVIDER) {
    return [
      { to: '/provider/dashboard', label: 'Provider Dashboard', icon: LayoutDashboard },
      { to: '/provider/services', label: 'Manage Services', icon: Wrench },
      { to: '/provider/bookings', label: 'Booking Requests', icon: CalendarCheck },
      { to: '/settings', label: 'Profile Settings', icon: Settings },
    ];
  }
  return [
    { to: '/customer/dashboard', label: 'Customer Dashboard', icon: LayoutDashboard },
    { to: '/customer/bookings', label: 'My Bookings', icon: CalendarCheck },
    { to: '/services', label: 'Browse Services', icon: Briefcase },
    { to: '/settings', label: 'Profile Settings', icon: Settings },
  ];
}

export function DashboardLayout({ title, subtitle, actions, children }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const items = getSidebarItems(currentUser?.role);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 border px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
        : 'border-transparent text-[#737373] hover:bg-[#F2F2F2] hover:text-[#171717]'
    }`;

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] p-5">
      <div>
        <div className="mb-6 flex items-center gap-3 border border-[#E5E5E5] bg-[#F7F7F7] p-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#171717] bg-[#FFFFFF] text-xs font-semibold text-[#171717]">
            {getInitials(currentUser?.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#171717]">
              {currentUser?.name}
            </p>
            <p className="truncate text-xs capitalize text-[#737373]">
              {currentUser?.role} Workspace
            </p>
          </div>
        </div>

        <nav className="space-y-1.5" aria-label="Dashboard navigation">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#E5E5E5] pt-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.75} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[#E5E5E5] bg-[#FFFFFF] lg:block">
          <div className="sticky top-16 h-[calc(100vh-4rem)]">{SidebarContent}</div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#171717]/30"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="relative z-10 w-72 border-r border-[#E5E5E5] bg-[#FFFFFF]">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-4">
                <span className="text-sm font-semibold text-[#171717]">Workspace Menu</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 text-[#737373] hover:text-[#171717]"
                  aria-label="Close sidebar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {SidebarContent}
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 bg-[#FFFFFF] px-4 py-8 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-end">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="mt-0.5 border border-[#E5E5E5] bg-[#FFFFFF] p-2 text-[#171717] hover:bg-[#F2F2F2] lg:hidden"
                aria-label="Open workspace menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#171717]">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-[#737373]">{subtitle}</p>}
              </div>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
