import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.ts";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute — wraps any route that requires authentication.
 *
 * - If the user is logged in: renders the children normally.
 * - If not logged in: redirects to /Login, and remembers where
 *   they were trying to go (via location state) so you can send
 *   them back after a successful login.
 * - While session is being restored (isLoading): renders nothing
 *   to avoid a flash of the login page on page refresh.
 *
 * Usage in header.tsx:
 *   <Route path="/Dashboard" element={
 *     <ProtectedRoute><Dashboard /></ProtectedRoute>
 *   } />
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/Login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
