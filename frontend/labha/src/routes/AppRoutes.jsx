import { Navigate, Route, Routes } from "react-router-dom";

import PublicRoute from "./PublicRoute.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

import AuthLayout from "../components/layout/AuthLayout.jsx";
import AppLayout from "../components/layout/AppLayout.jsx";

import Landing from "../pages/public/Landing.jsx";
import AuthPage from "../pages/public/AuthPage.jsx";

import Dashboard from "../pages/protected/Dashboard.jsx";
import Transactions from "../pages/protected/Transactions.jsx";
import Accounts from "../pages/protected/Accounts.jsx";
import Budgets from "../pages/protected/Budgets.jsx";
import Settlements from "../pages/protected/Settlements.jsx";
import Reports from "../pages/protected/Reports.jsx";
import Settings from "../pages/protected/Settings.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />

      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/auth" element={<AuthPage />} />
        </Route>
      </Route>

      <Route
        path="/login"
        element={<Navigate to="/auth?mode=login" replace />}
      />

      <Route
        path="/register"
        element={<Navigate to="/auth?mode=register" replace />}
      />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/settlements" element={<Settlements />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
