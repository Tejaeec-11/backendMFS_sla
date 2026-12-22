import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function Footer() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <footer className="border-t border-[#E5E5E5] bg-[#F7F7F7]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-[#737373] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Servex Technologies. Member access required.</p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-[#171717] hover:underline underline-offset-4">
              Login
            </Link>
            <Link to="/signup" className="hover:text-[#171717] hover:underline underline-offset-4">
              Create New Account
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#E5E5E5] bg-[#F7F7F7]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#171717]"
            >
              <span className="flex h-6 w-6 items-center justify-center bg-[#171717] text-xs font-bold text-[#FFFFFF]">
                S
              </span>
              <span>SERVEX</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#737373]">
              A curated multi-vendor marketplace connecting homeowners with verified local
              electricians, plumbers, HVAC specialists, cleaners, painters, carpenters,
              and appliance technicians.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
              Platform
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#737373]">
              <li>
                <Link to="/services" className="hover:text-[#171717] hover:underline underline-offset-4">
                  Browse Services
                </Link>
              </li>
              <li>
                <Link to="/settings" className="hover:text-[#171717] hover:underline underline-offset-4">
                  Profile Settings
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
              Categories
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#737373]">
              <li>
                <Link to="/services?category=cat-electricians" className="hover:text-[#171717] hover:underline underline-offset-4">
                  Electricians
                </Link>
              </li>
              <li>
                <Link to="/services?category=cat-plumbers" className="hover:text-[#171717] hover:underline underline-offset-4">
                  Plumbers
                </Link>
              </li>
              <li>
                <Link to="/services?category=cat-ac-repair" className="hover:text-[#171717] hover:underline underline-offset-4">
                  AC Repair Technicians
                </Link>
              </li>
              <li>
                <Link to="/services?category=cat-cleaning" className="hover:text-[#171717] hover:underline underline-offset-4">
                  House Cleaning
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5E5E5] pt-6 text-xs text-[#737373] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Servex Technologies. All rights reserved.</p>
          <p>All pricing displayed in Indian Rupees (INR).</p>
        </div>
      </div>
    </footer>
  );
}
