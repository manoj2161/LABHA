import { Navigate, Route, Routes } from "react-router-dom";

import PublicRoute from "./PublicRoute.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

import AuthLayout from "../components/layout/AuthLayout.jsx";
import AppLayout from "../components/layout/AppLayout.jsx";

import Landing from "../Pages/public/Landing.jsx";
import AuthPage from "../Pages/public/AuthPage.jsx";
import TermsOfService from "../Pages/public/TermsOfService.jsx";
import PrivacyPolicy from "../Pages/public/PrivacyPolicy.jsx";

import Dashboard from "../Pages/protected/Dashboard.jsx";
import Transactions from "../Pages/protected/Transactions.jsx";
import Accounts from "../Pages/protected/Accounts.jsx";
import Categories from "../Pages/protected/Categories.jsx";
import Budgets from "../Pages/protected/Budgets.jsx";
import Settlements from "../Pages/protected/Settlements.jsx";
import Reports from "../Pages/protected/Reports.jsx";
import Settings from "../Pages/protected/Settings.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Public Legal Pages */}
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />

      {/* Public Authentication Routes */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
        </Route>
      </Route>

      {/* Protected Application Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/settlements" element={<Settlements />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Unknown Routes Redirect to Landing Page */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
