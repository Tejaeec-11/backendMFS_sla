import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../hooks/useAuth';
import { usePlatform } from '../hooks/usePlatform';
import { LOCATIONS, ROLES } from '../utils/constants';
import {
  validateIndianPhone,
  validatePinCode,
  validateRequired,
} from '../utils/validators';

export function ProfileSettingsPage() {
  const { currentUser } = useAuth();
  const { updateUser, showToast } = usePlatform();

  const isProvider = currentUser?.role === ROLES.PROVIDER;

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '+91 ',
    location: LOCATIONS.includes(currentUser?.location)
      ? currentUser.location
      : LOCATIONS[0],
    address: currentUser?.address || '',
    pincode: currentUser?.pincode || '',
    businessName: currentUser?.businessName || '',
    specialty: currentUser?.specialty || '',
    experienceYears: currentUser?.experienceYears || 1,
    availability: currentUser?.availability || '',
    bio: currentUser?.bio || '',
    newPassword: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!currentUser) return;
    setForm((prev) => ({
      ...prev,
      name: currentUser.name || '',
      phone: currentUser.phone || '+91 ',
      location: LOCATIONS.includes(currentUser.location)
        ? currentUser.location
        : LOCATIONS[0],
      address: currentUser.address || '',
      pincode: currentUser.pincode || '',
      businessName: currentUser.businessName || '',
      specialty: currentUser.specialty || '',
      experienceYears: currentUser.experienceYears || 1,
      availability: currentUser.availability || '',
      bio: currentUser.bio || '',
    }));
  }, [currentUser]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateRequired(form.name, 'Full name'),
      phone: validateIndianPhone(form.phone),
      pincode: validatePinCode(form.pincode),
      ...(isProvider
        ? {
            businessName: validateRequired(form.businessName, 'Business name'),
            specialty: validateRequired(form.specialty, 'Specialty'),
          }
        : {}),
      ...(form.newPassword && form.newPassword.length < 6
        ? { newPassword: 'New password must be at least 6 characters.' }
        : {}),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      location: form.location,
      address: form.address.trim(),
      pincode: form.pincode.trim(),
      ...(form.newPassword ? { password: form.newPassword } : {}),
      ...(isProvider
        ? {
            businessName: form.businessName.trim(),
            specialty: form.specialty.trim(),
            experienceYears: Number(form.experienceYears) || 1,
            availability: form.availability.trim(),
            bio: form.bio.trim(),
            serviceAreas: [form.location],
          }
        : {}),
    };

    updateUser(currentUser.id, payload);
    setForm((prev) => ({ ...prev, newPassword: '' }));
    showToast('Profile settings saved.');
  };

  return (
    <DashboardLayout
      title="Profile Settings"
      subtitle="Manage your Tamil Nadu service location, contact details, and account security."
    >
      <div className="max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#E5E5E5] bg-[#F7F7F7] p-5">
          <div>
            <p className="text-sm font-semibold text-[#171717]">{currentUser?.email}</p>
            <p className="mt-0.5 text-xs capitalize text-[#737373]">
              Role: {currentUser?.role} · Location: {currentUser?.location || LOCATIONS[0]}
            </p>
          </div>
          {isProvider && <StatusBadge status={currentUser?.approvalStatus} />}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 border border-[#E5E5E5] bg-[#FFFFFF] p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-[#171717]">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.name && <p className="mt-1 text-xs text-[#171717]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="prof-phone" className="block text-xs font-medium text-[#171717]">
                Phone Number (+91)
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+91 98401 12345"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.phone && <p className="mt-1 text-xs text-[#171717]">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-location" className="block text-xs font-medium text-[#171717]">
                Tamil Nadu Location
              </label>
              <select
                id="prof-location"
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

            <div>
              <label htmlFor="prof-pincode" className="block text-xs font-medium text-[#171717]">
                6-Digit PIN Code
              </label>
              <input
                id="prof-pincode"
                type="text"
                maxLength={6}
                value={form.pincode}
                onChange={(e) => updateField('pincode', e.target.value)}
                placeholder="600004"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.pincode && <p className="mt-1 text-xs text-[#171717]">{errors.pincode}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-address" className="block text-xs font-medium text-[#171717]">
                Street Address (Tamil Nadu)
              </label>
              <input
                id="prof-address"
                type="text"
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="28 Luz Church Road, Mylapore, Chennai"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
            </div>

            <div>
              <label htmlFor="prof-pass" className="block text-xs font-medium text-[#171717]">
                New Password (Optional)
              </label>
              <input
                id="prof-pass"
                type="password"
                value={form.newPassword}
                onChange={(e) => updateField('newPassword', e.target.value)}
                placeholder="Leave blank to keep current"
                className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
              />
              {errors.newPassword && (
                <p className="mt-1 text-xs text-[#171717]">{errors.newPassword}</p>
              )}
            </div>
          </div>

          {isProvider && (
            <div className="space-y-4 border-t border-[#E5E5E5] pt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#171717]">
                Public Provider Profile
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="prof-business"
                    className="block text-xs font-medium text-[#171717]"
                  >
                    Business / Studio Name
                  </label>
                  <input
                    id="prof-business"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.businessName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prof-specialty"
                    className="block text-xs font-medium text-[#171717]"
                  >
                    Specialty Title
                  </label>
                  <input
                    id="prof-specialty"
                    type="text"
                    value={form.specialty}
                    onChange={(e) => updateField('specialty', e.target.value)}
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.specialty && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.specialty}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="prof-exp" className="block text-xs font-medium text-[#171717]">
                    Years of Experience
                  </label>
                  <input
                    id="prof-exp"
                    type="number"
                    min="0"
                    max="60"
                    value={form.experienceYears}
                    onChange={(e) => updateField('experienceYears', e.target.value)}
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-availability"
                    className="block text-xs font-medium text-[#171717]"
                  >
                    Operating Hours
                  </label>
                  <input
                    id="prof-availability"
                    type="text"
                    value={form.availability}
                    onChange={(e) => updateField('availability', e.target.value)}
                    placeholder="Mon - Sat, 8:00 AM - 6:00 PM"
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="prof-bio" className="block text-xs font-medium text-[#171717]">
                  Professional Bio
                </label>
                <textarea
                  id="prof-bio"
                  rows="3"
                  value={form.bio}
                  onChange={(e) => updateField('bio', e.target.value)}
                  className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-[#E5E5E5] pt-5">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
