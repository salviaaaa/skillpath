import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES, ROLES } from '../../utils/constants';
import LoadingSpinner from '../common/LoadingSpinner';

/**
 * ProtectedRoute — guards routes based on authentication and role.
 *
 * Admin users can access BOTH admin routes AND user routes.
 * Regular users can only access user routes.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Protected content
 * @param {string} [props.requiredRole] - Required role (optional)
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, profile, loading } = useAuth();
  const location = useLocation();

  if (loading || (isAuthenticated && !profile)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  const userRole = String(profile?.role || ROLES.USER).trim().toLowerCase();

  // Admin can access everything (admin + user routes)
  // Regular users can only access user routes
  if (requiredRole && userRole !== requiredRole && userRole !== ROLES.ADMIN) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return children;
}
