import { Navigate, Outlet } from 'react-router-dom';
import { useGetMeQuery } from '../../features/auth/authApi';
import { LoadingState } from '../../components/ui/LoadingState';

export function ProtectedRoute() {
  const token = sessionStorage.getItem('token');
  const { data, isLoading, isError } = useGetMeQuery(undefined, {
    skip: !token,
  });

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return <LoadingState message="Checking session..." />;
  }

  if (isError || !data?.user) {
    sessionStorage.removeItem('token');
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
