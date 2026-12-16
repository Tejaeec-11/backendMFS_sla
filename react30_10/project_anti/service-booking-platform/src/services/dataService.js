import { BOOKING_STATUS, STORAGE_KEYS } from '../utils/constants';
import { generateBookingCode, generateId } from '../utils/formatters';
import { readStorage, writeStorage } from './storageService';

export function fetchAllPlatformData() {
  return {
    users: readStorage(STORAGE_KEYS.USERS, []),
    categories: readStorage(STORAGE_KEYS.CATEGORIES, []),
    services: readStorage(STORAGE_KEYS.SERVICES, []),
    bookings: readStorage(STORAGE_KEYS.BOOKINGS, []),
    reviews: readStorage(STORAGE_KEYS.REVIEWS, []),
  };
}

export function updateUserRecord(userId, updates) {
  const users = readStorage(STORAGE_KEYS.USERS, []);
  const nextUsers = users.map((u) => (u.id === userId ? { ...u, ...updates } : u));
  writeStorage(STORAGE_KEYS.USERS, nextUsers);
  return nextUsers;
}

export function deleteUserRecord(userId) {
  const users = readStorage(STORAGE_KEYS.USERS, []).filter((u) => u.id !== userId);
  const services = readStorage(STORAGE_KEYS.SERVICES, []).filter((s) => s.providerId !== userId);
  writeStorage(STORAGE_KEYS.USERS, users);
  writeStorage(STORAGE_KEYS.SERVICES, services);
  return { users, services };
}

export function saveCategoryRecord(categoryData) {
  const categories = readStorage(STORAGE_KEYS.CATEGORIES, []);
  if (categoryData.id) {
    const next = categories.map((c) => (c.id === categoryData.id ? { ...c, ...categoryData } : c));
    writeStorage(STORAGE_KEYS.CATEGORIES, next);
    return next;
  }
  const slug = categoryData.name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const created = {
    id: generateId('cat'),
    name: categoryData.name.trim(),
    slug: slug || generateId('slug'),
    description: categoryData.description.trim(),
    icon: categoryData.icon || 'Briefcase',
  };
  const next = [...categories, created];
  writeStorage(STORAGE_KEYS.CATEGORIES, next);
  return next;
}

export function deleteCategoryRecord(categoryId) {
  const categories = readStorage(STORAGE_KEYS.CATEGORIES, []).filter((c) => c.id !== categoryId);
  writeStorage(STORAGE_KEYS.CATEGORIES, categories);
  return categories;
}

export function saveServiceRecord(serviceData) {
  const services = readStorage(STORAGE_KEYS.SERVICES, []);
  if (serviceData.id) {
    const next = services.map((s) => (s.id === serviceData.id ? { ...s, ...serviceData } : s));
    writeStorage(STORAGE_KEYS.SERVICES, next);
    return next;
  }
  const created = {
    ...serviceData,
    id: generateId('srv'),
    isActive: serviceData.isActive ?? true,
    createdAt: new Date().toISOString(),
  };
  const next = [created, ...services];
  writeStorage(STORAGE_KEYS.SERVICES, next);
  return next;
}

export function deleteServiceRecord(serviceId) {
  const services = readStorage(STORAGE_KEYS.SERVICES, []).filter((s) => s.id !== serviceId);
  writeStorage(STORAGE_KEYS.SERVICES, services);
  return services;
}

export function createBookingRecord(bookingData) {
  const bookings = readStorage(STORAGE_KEYS.BOOKINGS, []);
  const now = new Date().toISOString();
  const created = {
    ...bookingData,
    id: generateBookingCode(),
    status: BOOKING_STATUS.PENDING,
    createdAt: now,
    updatedAt: now,
  };
  const next = [created, ...bookings];
  writeStorage(STORAGE_KEYS.BOOKINGS, next);
  return { bookings: next, created };
}

export function updateBookingStatusRecord(bookingId, status) {
  const bookings = readStorage(STORAGE_KEYS.BOOKINGS, []);
  const next = bookings.map((b) =>
    b.id === bookingId ? { ...b, status, updatedAt: new Date().toISOString() } : b
  );
  writeStorage(STORAGE_KEYS.BOOKINGS, next);
  return next;
}

export function createReviewRecord(reviewData) {
  const reviews = readStorage(STORAGE_KEYS.REVIEWS, []);
  const created = {
    ...reviewData,
    id: generateId('rev'),
    createdAt: new Date().toISOString(),
  };
  const next = [created, ...reviews];
  writeStorage(STORAGE_KEYS.REVIEWS, next);
  return next;
}
