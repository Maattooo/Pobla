import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.tsx";

/**
 * useAuth — access the logged-in user and auth actions from any component.
 *
 * Usage:
 *   const { user, isAuthenticated, login, logout, error } = useAuth();
 *
 * Must be used inside <AuthProvider>. Throws a clear error if used outside.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>. Wrap your app in <AuthProvider> in main.tsx.");
  }

  return context;
};
