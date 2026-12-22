import { ROLES, STORAGE_KEYS } from '../utils/constants';
import { generateId } from '../utils/formatters';
import { readStorage, removeStorage, writeStorage } from './storageService';

export function getSessionUser() {
  const session = readStorage(STORAGE_KEYS.SESSION, null);
  if (!session?.userId) return null;
  const users = readStorage(STORAGE_KEYS.USERS, []);
  const user = users.find((item) => item.id === session.userId);
  if (!user || user.status === 'suspended') {
    removeStorage(STORAGE_KEYS.SESSION);
    return null;
  }
  return user;
}

export function loginWithCredentials({ email, password }) {
  const normalized = email.trim().toLowerCase();
  const users = readStorage(STORAGE_KEYS.USERS, []);
  const matched = users.find(
    (u) => u.email.toLowerCase() === normalized && u.password === password
  );

  if (!matched) {
    throw new Error('Invalid email address or password.');
  }

  if (matched.status === 'suspended') {
    throw new Error('This account has been suspended. Please contact support.');
  }

  writeStorage(STORAGE_KEYS.SESSION, {
    userId: matched.id,
    loggedInAt: new Date().toISOString(),
  });

  return matched;
}

export function registerAccount(payload) {
  const users = readStorage(STORAGE_KEYS.USERS, []);
  const normalized = payload.email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    throw new Error('An account with this email already exists.');
  }

  const isProvider = payload.role === ROLES.PROVIDER;
  const newUser = {
    id: generateId(isProvider ? 'usr-prov' : 'usr-cust'),
    name: payload.name.trim(),
    email: normalized,
    password: payload.password,
    role: isProvider ? ROLES.PROVIDER : ROLES.CUSTOMER,
    phone: payload.phone?.trim() || '+91 98400 00000',
    location: payload.location?.trim() || 'Chennai',
    address: payload.address?.trim() || '',
    pincode: payload.pincode?.trim() || '',
    status: 'active',
    createdAt: new Date().toISOString(),
    ...(isProvider
      ? {
          approvalStatus: 'pending',
          businessName: payload.businessName?.trim() || `${payload.name.trim()} Services`,
          specialty: payload.specialty?.trim() || 'Independent Service Specialist',
          experienceYears: Number(payload.experienceYears) || 1,
          bio: payload.bio?.trim() || 'New verified service provider joining Servex.',
          availability: 'Mon - Fri, 9:00 AM - 5:00 PM',
          serviceAreas: [payload.location?.trim() || 'Chennai'],
          verified: false,
        }
      : {}),
  };

  const nextUsers = [...users, newUser];
  writeStorage(STORAGE_KEYS.USERS, nextUsers);

  return newUser;
}

export function logoutSession() {
  removeStorage(STORAGE_KEYS.SESSION);
}

export function getDashboardPathByRole(role) {
  switch (role) {
    case ROLES.ADMIN:
      return '/admin/dashboard';
    case ROLES.PROVIDER:
      return '/provider/dashboard';
    case ROLES.CUSTOMER:
    default:
      return '/customer/dashboard';
  }
}
