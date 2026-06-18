import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { JSX } from 'react/jsx-runtime';

interface Props {
  children: JSX.Element;
}

const ProtectedRoute = ({
  children,
}: Props) => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn
    ? children
    : <Navigate to="/login" />;
};

export default ProtectedRoute;