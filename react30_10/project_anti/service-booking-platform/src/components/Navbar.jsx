import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, User, X } from 'lucide-react';
import logoSvg from '../assets/logo.svg';
import { useAuth } from '../hooks/useAuth';
import { getDashboardPathByRole } from '../services/authService';

export function Navbar() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login', { replace: true });
  };

  const dashboardPath = currentUser ? getDashboardPathByRole(currentUser.role) : '/login';

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap text-sm font-medium transition-colors hover:underline underline-offset-4 decoration-[#171717] ${
      isActive ? 'text-[#171717] underline' : 'text-[#737373] hover:text-[#171717]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-[#FFFFFF]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to={isAuthenticated ? '/' : '/login'}
          className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-[#171717]"
        >
          <img src={logoSvg} alt="Servex logo" className="h-7 w-7" />
          <span>SERVEX</span>
        </Link>

        {isAuthenticated && (
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to={dashboardPath} className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              Profile Settings
            </NavLink>
          </nav>
        )}

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 whitespace-nowrap border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
              >
                <User className="h-4 w-4" />
                <span>{currentUser.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 whitespace-nowrap bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="whitespace-nowrap border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F2F2F2]"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="whitespace-nowrap bg-[#171717] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
              >
                Create New Account
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-[#E5E5E5] p-2 text-[#171717] hover:bg-[#F2F2F2] lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E5E5] bg-[#FFFFFF] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-3">
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/services"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass}
                >
                  Services
                </NavLink>
                <NavLink
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass}
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/settings"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass}
                >
                  Profile Settings
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex w-full items-center justify-center gap-2 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF]"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-center text-sm font-medium text-[#171717]"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="bg-[#171717] px-4 py-2.5 text-center text-sm font-medium text-[#FFFFFF]"
                >
                  Create New Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
