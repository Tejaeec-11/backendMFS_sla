import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  createBookingRecord,
  createReviewRecord,
  deleteCategoryRecord,
  deleteServiceRecord,
  deleteUserRecord,
  fetchAllPlatformData,
  saveCategoryRecord,
  saveServiceRecord,
  updateBookingStatusRecord,
  updateUserRecord,
} from '../services/dataService';
import { initializeSeedData } from '../services/storageService';
import { PROVIDER_APPROVAL, ROLES } from '../utils/constants';
import { useAuth } from '../hooks/useAuth';

export const PlatformContext = createContext(null);

export function PlatformProvider({ children }) {
  const { refreshSession } = useAuth();
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const loadData = useCallback(() => {
    initializeSeedData();
    const data = fetchAllPlatformData();
    setUsers(data.users);
    setCategories(data.categories);
    setServices(data.services);
    setBookings(data.bookings);
    setReviews(data.reviews);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const updateUser = useCallback(
    (userId, updates) => {
      const nextUsers = updateUserRecord(userId, updates);
      setUsers(nextUsers);
      refreshSession();
      return nextUsers;
    },
    [refreshSession]
  );

  const removeUser = useCallback((userId) => {
    const result = deleteUserRecord(userId);
    setUsers(result.users);
    setServices(result.services);
  }, []);

  const updateProviderApproval = useCallback(
    (providerId, approvalStatus) => {
      const nextUsers = updateUserRecord(providerId, {
        approvalStatus,
        verified: approvalStatus === PROVIDER_APPROVAL.APPROVED,
      });
      setUsers(nextUsers);
      refreshSession();
    },
    [refreshSession]
  );

  const saveCategory = useCallback((categoryData) => {
    const next = saveCategoryRecord(categoryData);
    setCategories(next);
    return next;
  }, []);

  const removeCategory = useCallback((categoryId) => {
    const next = deleteCategoryRecord(categoryId);
    setCategories(next);
  }, []);

  const saveService = useCallback((serviceData) => {
    const next = saveServiceRecord(serviceData);
    setServices(next);
    return next;
  }, []);

  const removeService = useCallback((serviceId) => {
    const next = deleteServiceRecord(serviceId);
    setServices(next);
  }, []);

  const createBooking = useCallback((bookingData) => {
    const result = createBookingRecord(bookingData);
    setBookings(result.bookings);
    return result.created;
  }, []);

  const updateBookingStatus = useCallback((bookingId, status) => {
    const next = updateBookingStatusRecord(bookingId, status);
    setBookings(next);
    return next;
  }, []);

  const addReview = useCallback((reviewData) => {
    const next = createReviewRecord(reviewData);
    setReviews(next);
    return next;
  }, []);

  const customers = useMemo(
    () => users.filter((u) => u.role === ROLES.CUSTOMER),
    [users]
  );

  const providers = useMemo(
    () => users.filter((u) => u.role === ROLES.PROVIDER),
    [users]
  );

  const approvedProviders = useMemo(
    () =>
      providers.filter(
        (p) => p.approvalStatus === PROVIDER_APPROVAL.APPROVED && p.status !== 'suspended'
      ),
    [providers]
  );

  const publicServices = useMemo(() => {
    const approvedIds = new Set(approvedProviders.map((p) => p.id));
    return services.filter((s) => s.isActive && approvedIds.has(s.providerId));
  }, [services, approvedProviders]);

  const value = useMemo(
    () => ({
      users,
      customers,
      providers,
      approvedProviders,
      categories,
      services,
      publicServices,
      bookings,
      reviews,
      loading,
      toast,
      showToast,
      dismissToast,
      loadData,
      updateUser,
      removeUser,
      updateProviderApproval,
      saveCategory,
      removeCategory,
      saveService,
      removeService,
      createBooking,
      updateBookingStatus,
      addReview,
    }),
    [
      users,
      customers,
      providers,
      approvedProviders,
      categories,
      services,
      publicServices,
      bookings,
      reviews,
      loading,
      toast,
      showToast,
      dismissToast,
      loadData,
      updateUser,
      removeUser,
      updateProviderApproval,
      saveCategory,
      removeCategory,
      saveService,
      removeService,
      createBooking,
      updateBookingStatus,
      addReview,
    ]
  );

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}
