import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
// The correct flow is: //http://localhost:5173/customer/dashboard
// 1. New user → Register.
// 2. Existing user → Login.
// 3. After successful login → Go to the correct dashboard based on their role.

// 1. Admin =Full control
// - Manage all customers and providers.
// - View and manage service bookings.
// - Approve or reject new provider registration requests.
// - Manage service categories and services.
// - Monitor the entire platform.

// 2. Provider= Service provider
// - Register as a provider.
// - Add their service details (plumbing, electrical, AC repair, painting, etc.).
// - Submit their profile for admin approval.
// - Wait until the admin approves their account.
// - Once approved, become available for customer bookings.
// - Receive and manage booking requests.
// - Update booking status.
// Important: A provider who hasn't been approved should not receive customer orders.

// 3. Customer= Service customer
// - Create an account and log in.
// - Browse available services.
// - Choose the service they need.
// - View provider details.
// - Select a provider and book a service.
// - Track booking status.
// - Give reviews after service completion.

// Overall workflow => Provider registers => Waiting for approval=> Admin approves=>Provider becomes active=>-
//-=>Customer registers / logs in=>Browses available services=> Books an approved provider=>Provider receives booking
// One important security rule: Customers, Providers and Admins must only access their own permitted dashboards and actions.