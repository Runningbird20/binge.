import LoadingBar from './LoadingBar';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { canAccessUserType, getDefaultRouteForUserType } from '../utils/userAccess';
import { rememberPartyLink } from '../utils/watchParty';

export default function ProtectedRoute({ children, allowedUserTypes }) {
  const { isAuthenticated, authLoading, user, canUseAdminFeatures, canUseDevFeatures } = useAuth();

  if (authLoading) return <LoadingBar label="Loading your account…" />;

  if (!isAuthenticated) {
    // A watch party link survives signing in and choosing a profile.
    if (typeof window !== 'undefined' && /[?&]party=/.test(window.location.search)) {
      rememberPartyLink(window.location.pathname + window.location.search);
    }
    return <Navigate to="/login" replace />;
  }

  // Admin/dev routes: the account may hold that role, but a non-default
  // (sub-)profile never gets to use it — see canUseAdminFeatures.
  const effectiveUser = {
    ...user,
    isAdmin: canUseAdminFeatures,
    isDev: canUseDevFeatures,
    userType: canUseAdminFeatures ? 'admin' : canUseDevFeatures ? 'dev' : 'user',
  };

  if (!canAccessUserType(effectiveUser, allowedUserTypes)) {
    return <Navigate to={getDefaultRouteForUserType(user)} replace />;
  }

  return children;
}
