import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { usePlatform } from '../hooks/usePlatform';
import { getDashboardPathByRole } from '../services/authService';

function UnauthorizedRedirect({ to }) {
  const { showToast } = usePlatform();

  useEffect(() => {
    showToast('Access denied. Redirected to your authorized dashboard.');
  }, [showToast]);

  return <Navigate to={to} replace />;
}

export function ProtectedRoute({ allowedRoles, children }) {
  const { currentUser, isAuthenticated, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FFFFFF]">
        <div className="border border-[#E5E5E5] bg-[#F7F7F7] px-5 py-3 text-sm text-[#737373]">
          Verifying session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <UnauthorizedRedirect to={getDashboardPathByRole(currentUser.role)} />;
  }

  return children;
}
