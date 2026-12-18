import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  // Wait until the backend session check finishes
  if (loading) {
    return null;
  }

  // Redirect logged-out users
  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/auth?mode=login" replace />
  );
}
