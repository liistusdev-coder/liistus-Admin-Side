import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isAdminSession, useAuthStore } from '../../stores/authStore';

export const RequireAdmin = () => {
  const isAdmin = useAuthStore(isAdminSession);
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
};
