import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return null;
  }

  // Allow the login page to remain open after registration
  if (
    isAuthenticated &&
    location.pathname === "/auth" &&
    location.search === "?mode=login"
  ) {
    return <Outlet />;
  }

  // Redirect other authenticated users to dashboard
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
