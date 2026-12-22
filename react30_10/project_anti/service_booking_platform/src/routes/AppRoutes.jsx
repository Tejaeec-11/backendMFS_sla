import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { ManageBookingsPage } from '../pages/admin/ManageBookingsPage';
import { ManageProvidersPage } from '../pages/admin/ManageProvidersPage';
import { ManageUsersPage } from '../pages/admin/ManageUsersPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { SignupPage } from '../pages/auth/SignupPage';
import { BookingPage } from '../pages/BookingPage';
import { CustomerDashboard } from '../pages/customer/CustomerDashboard';
import { MyBookingsPage } from '../pages/customer/MyBookingsPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProfileSettingsPage } from '../pages/ProfileSettingsPage';
import { BookingRequestsPage } from '../pages/provider/BookingRequestsPage';
import { ManageServicesPage } from '../pages/provider/ManageServicesPage';
import { ProviderDashboard } from '../pages/provider/ProviderDashboard';
import { ProviderProfilePage } from '../pages/ProviderProfilePage';
import { ServiceDetailsPage } from '../pages/ServiceDetailsPage';
import { ServicesListingPage } from '../pages/ServicesListingPage';
import { getDashboardPathByRole } from '../services/authService';
import { ROLES } from '../utils/constants';
import { ProtectedRoute } from './ProtectedRoute';

const ALL_ROLES = [ROLES.CUSTOMER, ROLES.PROVIDER, ROLES.ADMIN];

function GuestRoute({ children }) {
  const { currentUser, isAuthenticated, authLoading } = useAuth();
  if (authLoading) return null;
  if (isAuthenticated && currentUser) {
    return <Navigate to={getDashboardPathByRole(currentUser.role)} replace />;
  }
  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Authentication Routes */}
      <Route
        path="/login"
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <GuestRoute>
            <SignupPage />
          </GuestRoute>
        }
      />
      <Route
        path="/register"
        element={
          <GuestRoute>
            <SignupPage />
          </GuestRoute>
        }
      />

      {/* Protected Marketplace Routes (Mandatory Authentication) */}
      <Route
        path="/"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <ServicesListingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services/:id"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <ServiceDetailsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/providers/:id"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <ProviderProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/book/:serviceId"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <BookingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <ProfileSettingsPage />
          </ProtectedRoute>
        }
      />

      {/* Customer Routes */}
      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute allowedRoles={[ROLES.CUSTOMER]}>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/bookings"
        element={
          <ProtectedRoute allowedRoles={[ROLES.CUSTOMER]}>
            <MyBookingsPage />
          </ProtectedRoute>
        }
      />

      {/* Provider Routes */}
      <Route
        path="/provider/dashboard"
        element={
          <ProtectedRoute allowedRoles={[ROLES.PROVIDER]}>
            <ProviderDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/services"
        element={
          <ProtectedRoute allowedRoles={[ROLES.PROVIDER]}>
            <ManageServicesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/bookings"
        element={
          <ProtectedRoute allowedRoles={[ROLES.PROVIDER]}>
            <BookingRequestsPage />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageUsersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/providers"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageProvidersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageBookingsPage />
          </ProtectedRoute>
        }
      />

      {/* Protected 404 (unauthenticated users redirect to /login) */}
      <Route
        path="*"
        element={
          <ProtectedRoute allowedRoles={ALL_ROLES}>
            <NotFoundPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
