import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export const PublicRoute = () => {
  const { user, isLoading } = useContext(AppContext);

  if (isLoading) {
    return null;
  }

  if (user) {
    return <Navigate to="/feed" replace />;
  }

  return <Outlet />;
};
