import { Navigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const ProtectedRoute = ({
  children,
}: Props) => {
  const { isLoggedIn } =
    useAuth();

  if (!isLoggedIn) {
    return (
      <Navigate to="/login" />
    );
  }

  return children;
};

export default ProtectedRoute;