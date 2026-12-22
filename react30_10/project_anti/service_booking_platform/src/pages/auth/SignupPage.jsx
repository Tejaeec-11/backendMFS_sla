import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { usePlatform } from '../../hooks/usePlatform';
import { LOCATIONS, ROLES } from '../../utils/constants';
import {
  validateEmail,
  validateIndianPhone,
  validatePassword,
  validateRequired,
} from '../../utils/validators';

export function SignupPage() {
  const { signup } = useAuth();
  const { loadData, showToast } = usePlatform();
  const navigate = useNavigate();

  const [role, setRole] = useState(ROLES.CUSTOMER);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    location: LOCATIONS[0],
    businessName: '',
    specialty: '',
    experienceYears: '3',
    bio: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    const passwordErr = validatePassword(form.password);
    let confirmErr = validateRequired(form.confirmPassword, 'Confirm password');
    if (!confirmErr && form.password !== form.confirmPassword) {
      confirmErr = 'Passwords do not match.';
    }

    const nextErrors = {
      name: validateRequired(form.name, 'Full name'),
      email: validateEmail(form.email),
      phone: validateIndianPhone(form.phone),
      password: passwordErr,
      confirmPassword: confirmErr,
      ...(role === ROLES.PROVIDER
        ? {
            businessName: validateRequired(form.businessName, 'Business name'),
            specialty: validateRequired(form.specialty, 'Specialty'),
          }
        : {}),
    };

    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) return;

    try {
      signup({ ...form, role });
      loadData();
      showToast(
        role === ROLES.PROVIDER
          ? 'Provider account registered (pending admin approval). Please log in.'
          : 'Registration successful. Please log in to continue.'
      );
      navigate('/login', { replace: true });
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F7F7F7] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl border border-[#E5E5E5] bg-[#FFFFFF] p-8">
        <div className="mb-6 grid grid-cols-2 border border-[#E5E5E5]">
          <Link
            to="/login"
            className="bg-[#FFFFFF] py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#737373] transition-colors hover:bg-[#F2F2F2] hover:text-[#171717]"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-[#171717] py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]"
          >
            Create New Account
          </Link>
        </div>

        <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
          Registration
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#171717]">
          Create your Servex account
        </h1>
        <p className="mt-2 text-sm text-[#737373]">
          Select your role to register, then sign in with your new credentials.
        </p>

        {/* Role Selector */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          {[
            { value: ROLES.CUSTOMER, title: 'Customer', desc: 'Find and book local pros' },
            { value: ROLES.PROVIDER, title: 'Service Provider', desc: 'List services & manage jobs' },
          ].map((option) => {
            const active = role === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                className={`border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
                    : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F2F2F2]'
                }`}
              >
                <span className="block text-sm font-semibold">{option.title}</span>
                <span
                  className={`mt-0.5 block text-xs ${
                    active ? 'text-[#E5E5E5]' : 'text-[#737373]'
                  }`}
                >
                  {option.desc}
                </span>
              </button>
            );
          })}
        </div>

        {serverError && (
          <div className="mt-5 border border-[#171717] bg-[#F7F7F7] px-4 py-3 text-sm text-[#171717]">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="signup-name" className="block text-xs font-medium text-[#171717]">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Aarav Sharma"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.name && <p className="mt-1 text-xs text-[#171717]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-medium text-[#171717]">
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="aarav@example.com"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.email && <p className="mt-1 text-xs text-[#171717]">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="signup-phone" className="block text-xs font-medium text-[#171717]">
                Phone Number
              </label>
              <input
                id="signup-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.phone && <p className="mt-1 text-xs text-[#171717]">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="signup-location" className="block text-xs font-medium text-[#171717]">
                City / Location
              </label>
              <select
                id="signup-location"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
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
              <label htmlFor="signup-password" className="block text-xs font-medium text-[#171717]">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                placeholder="Minimum 6 characters"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.password && <p className="mt-1 text-xs text-[#171717]">{errors.password}</p>}
            </div>

            <div>
              <label
                htmlFor="signup-confirm-password"
                className="block text-xs font-medium text-[#171717]"
              >
                Confirm Password
              </label>
              <input
                id="signup-confirm-password"
                type="password"
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-[#171717]">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          {role === ROLES.PROVIDER && (
            <div className="space-y-4 border border-[#E5E5E5] bg-[#F7F7F7] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                Provider Profile Details
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="signup-business" className="block text-xs font-medium text-[#171717]">
                    Business / Studio Name
                  </label>
                  <input
                    id="signup-business"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="Sharma Electrical Works"
                    className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.businessName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="signup-specialty" className="block text-xs font-medium text-[#171717]">
                    Primary Specialty
                  </label>
                  <input
                    id="signup-specialty"
                    type="text"
                    value={form.specialty}
                    onChange={(e) => updateField('specialty', e.target.value)}
                    placeholder="Licensed Electrician"
                    className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.specialty && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.specialty}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="signup-exp" className="block text-xs font-medium text-[#171717]">
                    Years Experience
                  </label>
                  <input
                    id="signup-exp"
                    type="number"
                    min="0"
                    max="60"
                    value={form.experienceYears}
                    onChange={(e) => updateField('experienceYears', e.target.value)}
                    className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="signup-bio" className="block text-xs font-medium text-[#171717]">
                    Short Bio
                  </label>
                  <input
                    id="signup-bio"
                    type="text"
                    value={form.bio}
                    onChange={(e) => updateField('bio', e.target.value)}
                    placeholder="Briefly describe your certifications and work approach"
                    className="mt-1.5 w-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                </div>
              </div>
              <p className="text-xs text-[#737373]">
                New provider accounts require admin approval before appearing in public listings.
              </p>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
          >
            <span>Create Account</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#737373]">
          Already registered?{' '}
          <Link to="/login" className="font-medium text-[#171717] underline underline-offset-4">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
