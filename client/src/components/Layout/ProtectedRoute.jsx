import { Navigate } from 'react-router-dom';
import { isAuthenticated, isAdmin } from '../../utils/auth';

/**
 * Protected Route Component
 * Redirects to login if not authenticated
 * Redirects admin to admin dashboard, user to user dashboard
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin()) {
    return <Navigate to="/user" replace />;
  }

  return children;
};

export default ProtectedRoute;

