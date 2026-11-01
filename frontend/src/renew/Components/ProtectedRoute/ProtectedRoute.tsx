import { Navigate, Outlet } from 'react-router-dom';
import { LoadingPage } from './page/LoadingPage';
import { useAuth } from '../../../hooks/useAuth';
import {useEffect} from 'react';

export function ProtectedRoute() {
  const { isLogin, isLoading } = useAuth();
  if (isLoading) return <LoadingPage />;
  if (!isLogin) return <Navigate to={'/signin'} replace />;

  return <Outlet/>;
}
