import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { getDashboardPathByRole } from '../../services/authService';
import { validateEmail, validatePassword } from '../../utils/validators';

const DEMO_ACCOUNTS = [
  { label: 'Customer Demo', email: 'customer@servex.io', password: 'password123' },
  { label: 'Provider Demo', email: 'provider@servex.io', password: 'password123' },
  { label: 'Admin Demo', email: 'admin@servex.io', password: 'password123' },
];

export function LoginPage() {
  const { login } = useAuth();
  const { showToast } = usePlatform();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    try {
      const user = login({ email, password });
      showToast(`Signed in as ${user.name}`);
      navigate(getDashboardPathByRole(user.role), { replace: true });
    } catch (err) {
      setServerError(err.message);
    }
  };

  const applyDemo = (demo) => {
    setEmail(demo.email);
    setPassword(demo.password);
    setErrors({});
    setServerError('');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F7F7F7] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md border border-[#E5E5E5] bg-[#FFFFFF] p-8">
        <div className="mb-6 grid grid-cols-2 border border-[#E5E5E5]">
          <Link
            to="/login"
            className="bg-[#171717] py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-[#FFFFFF] py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#737373] transition-colors hover:bg-[#F2F2F2] hover:text-[#171717]"
          >
            Create New Account
          </Link>
        </div>

        <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
          Member Access
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#171717]">
          Sign in to your account
        </h1>
        <p className="mt-2 text-sm text-[#737373]">
          Authentication is required to browse services, book providers, or manage dashboards.
        </p>

        {serverError && (
          <div className="mt-5 border border-[#171717] bg-[#F7F7F7] px-4 py-3 text-sm text-[#171717]">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="login-email" className="block text-xs font-medium text-[#171717]">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#171717]"
            />
            {errors.email && <p className="mt-1 text-xs text-[#171717]">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-medium text-[#171717]">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#171717]"
            />
            {errors.password && <p className="mt-1 text-xs text-[#171717]">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
          >
            <span>Login</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-8 border-t border-[#E5E5E5] pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
            Quick Demo Credentials
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {DEMO_ACCOUNTS.map((demo) => (
              <button
                key={demo.label}
                type="button"
                onClick={() => applyDemo(demo)}
                className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F2F2F2]"
              >
                {demo.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[#737373]">
          New to Servex?{' '}
          <Link to="/signup" className="font-medium text-[#171717] underline underline-offset-4">
            Create New Account
          </Link>
        </p>
      </div>
    </div>
  );
}
