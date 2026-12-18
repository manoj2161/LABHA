import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Bell,
  Landmark,
  LayoutGrid,
  LogOut,
  PieChart,
  Plus,
  Receipt,
  Users,
  X,
  CheckCheck,
  Wallet,
  AlertTriangle,
  CalendarClock,
  Tags,
} from "lucide-react";

import Logo from "../common/Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import AddTransactionModal from "../transactions/AddTransactionModal.jsx";
import api from "../../api/axios.js";

const TABS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    mobileLabel: "Home",
    icon: LayoutGrid,
  },
  {
    to: "/transactions",
    label: "Transactions",
    mobileLabel: "Activity",
    icon: Receipt,
  },
  {
    to: "/accounts",
    label: "Accounts",
    mobileLabel: "Accounts",
    icon: Landmark,
  },
  {
    to: "/categories",
    label: "Categories",
    mobileLabel: "Categories",
    icon: Tags,
  },
  {
    to: "/budgets",
    label: "Budgets",
    mobileLabel: "Budgets",
    icon: PieChart,
  },
  {
    to: "/settlements",
    label: "People & Settlements",
    mobileLabel: "Settle",
    icon: Users,
  },
  { to: "/reports", label: "Reports" },
  { to: "/settings", label: "Settings" },
];

// Convert a date into a readable relative time.
function getRelativeTime(date) {
  if (!date) return "";

  const difference = Date.now() - new Date(date).getTime();

  if (Number.isNaN(difference)) return "";

  const minutes = Math.floor(difference / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);

  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;

  return new Date(date).toLocaleDateString("en-IN");
}

function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const displayName = user?.name || "User";

  const initials = displayName
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Account menu"
        aria-expanded={open}
        className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container text-label-md flex items-center justify-center"
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-md py-1 z-50 shadow-lg">
          <p className="px-3 py-2 text-label-md text-on-surface-variant truncate">
            {user?.email || "Account"}
          </p>

          <div className="md:hidden">
            <button
              onClick={() => {
                setOpen(false);
                navigate("/reports");
              }}
              className="w-full text-left px-3 py-2 text-body-md hover:bg-surface-container"
            >
              Reports
            </button>

            <button
              onClick={() => {
                setOpen(false);
                navigate("/settings");
              }}
              className="w-full text-left px-3 py-2 text-body-md hover:bg-surface-container"
            >
              Settings
            </button>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-body-md hover:bg-surface-container"
          >
            <LogOut size={16} />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

function NotificationPanel({
  notifications,
  setNotifications,
  onClose,
  loading,
  error,
  onRetry,
}) {
  const [updating, setUpdating] = useState(false);

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  async function markAllAsRead() {
    try {
      setUpdating(true);

      await api.patch("/notifications/read-all");

      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          isRead: true,
        })),
      );
    } catch (error) {
      console.error("Marking notifications as read failed:", error);
    } finally {
      setUpdating(false);
    }
  }

  async function markAsRead(id) {
    const notification = notifications.find((item) => item._id === id);

    if (!notification || notification.isRead) return;

    try {
      await api.patch(`/notifications/${id}/read`);

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, isRead: true } : item,
        ),
      );
    } catch (error) {
      console.error("Marking notification as read failed:", error);
    }
  }

  function getNotificationIcon(type) {
    if (type === "budget_warning" || type === "budget_exceeded") {
      return AlertTriangle;
    }

    if (type === "recurring_payment" || type === "repayment_reminder") {
      return CalendarClock;
    }

    if (type === "daily_summary") {
      return Wallet;
    }

    return AlertTriangle;
  }

  return (
    <>
      {/* Mobile backdrop */}
      <button
        type="button"
        aria-label="Close notifications"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] md:hidden"
      />

      {/* Notification panel */}
      <div
        className="
          fixed z-50
          inset-x-3 top-16
          w-auto
          max-h-[calc(100dvh-5rem)]
          rounded-xl
          overflow-hidden
          bg-surface-container-lowest
          text-on-surface
          border border-outline-variant
          shadow-xl

          sm:inset-x-auto sm:right-4 sm:w-[360px]

          md:absolute md:right-0 md:top-11
          md:inset-x-auto md:w-[360px]
          md:max-h-[min(520px,calc(100vh-6rem))]
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-outline-variant">
          <div className="min-w-0">
            <h2 className="font-semibold text-base">Notifications</h2>

            <p className="text-xs text-on-surface-variant mt-0.5">
              {unreadCount > 0
                ? `${unreadCount} unread notifications`
                : "You're all caught up"}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close notifications"
            className="p-2 shrink-0 rounded-lg hover:bg-surface-container"
          >
            <X size={18} />
          </button>
        </div>

        {/* Mark all as read */}
        {unreadCount > 0 && (
          <div className="flex justify-end px-4 py-2 border-b border-outline-variant">
            <button
              onClick={markAllAsRead}
              disabled={updating}
              className="flex items-center gap-1.5 text-xs font-medium text-primary hover:opacity-75 disabled:opacity-50"
            >
              <CheckCheck size={15} />
              {updating ? "Updating..." : "Mark all as read"}
            </button>
          </div>
        )}

        {/* Scrollable notification list */}
        <div className="overflow-y-auto overscroll-contain max-h-[calc(100dvh-13rem)] md:max-h-[340px]">
          {loading ? (
            <p className="py-10 text-center text-sm text-on-surface-variant">
              Loading notifications...
            </p>
          ) : error ? (
            <div className="py-8 px-4 text-center">
              <p className="text-sm text-error">{error}</p>

              <button
                onClick={onRetry}
                className="mt-3 text-sm font-medium text-primary"
              >
                Try again
              </button>
            </div>
          ) : notifications.length > 0 ? (
            notifications.map((item) => {
              const Icon = getNotificationIcon(item.type);

              return (
                <button
                  key={item._id}
                  onClick={() => markAsRead(item._id)}
                  className={`w-full text-left flex gap-3 px-4 py-3 border-b border-outline-variant last:border-0 hover:bg-surface-container transition-colors ${
                    !item.isRead ? "bg-primary/5" : ""
                  }`}
                >
                  <div className="w-9 h-9 shrink-0 rounded-full bg-primary-container text-primary flex items-center justify-center">
                    <Icon size={17} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium break-words">
                        {item.title}
                      </p>

                      {!item.isRead && (
                        <span className="w-2 h-2 mt-1 rounded-full bg-primary shrink-0" />
                      )}
                    </div>

                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed break-words">
                      {item.message}
                    </p>

                    <p className="text-[11px] text-on-surface-variant mt-2">
                      {getRelativeTime(item.createdAt)}
                    </p>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="py-10 text-center">
              <Bell
                size={25}
                className="mx-auto text-on-surface-variant mb-2"
              />

              <p className="text-sm font-medium">No notifications</p>

              <p className="text-xs text-on-surface-variant mt-1">
                New updates will appear here.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-outline-variant px-4 py-3">
          <p className="text-center text-xs text-on-surface-variant">
            LABHA notifications
          </p>
        </div>
      </div>
    </>
  );
}

export default function AppLayout() {
  const [showTransactionModal, setShowTransactionModal] = useState(false);

  const [showNotifications, setShowNotifications] = useState(false);

  const [totalBalance, setTotalBalance] = useState(null);
  const [balanceError, setBalanceError] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(true);

  const [notificationsError, setNotificationsError] = useState("");

  // Fetch the real total balance from all accounts.
  async function fetchDashboard() {
    try {
      setBalanceError(false);

      const response = await api.get("/accounts");

      const accounts = response.data.accounts;

      const total = accounts.reduce(
        (sum, account) => sum + Number(account.currentBalance || 0),
        0,
      );

      setTotalBalance(total);
    } catch (error) {
      console.error("Fetching total balance failed:", error);

      setBalanceError(true);
    }
  }

  // Fetch the user's real notifications.
  async function fetchNotifications() {
    try {
      setNotificationsLoading(true);
      setNotificationsError("");

      const response = await api.get("/notifications");

      setNotifications(response.data.notifications);
    } catch (error) {
      console.error("Fetching notifications failed:", error);

      setNotificationsError("Unable to load notifications.");
    } finally {
      setNotificationsLoading(false);
    }
  }

  // Fetch balance and notifications when the layout loads.
  useEffect(() => {
    fetchDashboard();
    fetchNotifications();
  }, []);

  const formattedBalance =
    totalBalance === null
      ? balanceError
        ? "Unavailable"
        : "Loading..."
      : new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(totalBalance);

  // Refresh the balance after adding a transaction.
  function handleAddTransaction() {
    fetchDashboard();
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="sticky top-0 z-40">
        <div className="bg-on-surface text-surface-container-lowest">
          <div className="max-w-[1240px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-surface-container-lowest px-2.5 py-1 rounded-DEFAULT shrink-0">
                <Logo className="h-6" to="/dashboard" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                <span className="hidden sm:inline-block text-label-md text-surface-container-high">
                  Personal Ledger · INR (₹)
                </span>

                <span className="text-label-md sm:border-l sm:border-on-surface-variant sm:pl-2 font-semibold">
                  {formattedBalance}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowTransactionModal(true)}
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-DEFAULT bg-primary text-on-primary text-label-lg transition hover:opacity-90 active:scale-[0.98]"
              >
                <Plus size={16} />
                Record Entry
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotifications((previous) => !previous)}
                  aria-label="Notifications"
                  aria-expanded={showNotifications}
                  className="relative w-8 h-8 rounded-DEFAULT border border-on-surface-variant inline-flex items-center justify-center"
                >
                  <Bell size={18} />

                  {notifications.some((item) => !item.isRead) && (
                    <span className="w-2 h-2 rounded-full bg-primary-container absolute top-1 right-1" />
                  )}
                </button>

                {showNotifications && (
                  <NotificationPanel
                    notifications={notifications}
                    setNotifications={setNotifications}
                    loading={notificationsLoading}
                    error={notificationsError}
                    onRetry={fetchNotifications}
                    onClose={() => setShowNotifications(false)}
                  />
                )}
              </div>

              <UserMenu />
            </div>
          </div>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:block bg-surface-container-lowest border-b border-outline-variant">
          <nav
            aria-label="Main navigation"
            className="max-w-[1240px] mx-auto px-6 flex items-center gap-6 overflow-x-auto"
          >
            {TABS.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  `py-3 border-b-2 text-label-lg shrink-0 transition-colors duration-150 ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-on-surface-variant hover:text-on-surface"
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main page content */}
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 md:px-6 py-6 pb-24 md:pb-8">
        <Outlet />
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 w-full bg-surface-container-lowest border-t border-outline-variant grid grid-cols-6"
      >
        {TABS.filter((tab) => tab.icon).map(
          ({ to, mobileLabel, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex min-w-0 flex-col items-center justify-center gap-1 py-3 border-t-2 transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-on-surface-variant"
                }`
              }
            >
              <Icon size={20} className="shrink-0" />

              <span className="whitespace-nowrap text-[10px] leading-tight font-medium">
                {mobileLabel}
              </span>
            </NavLink>
          ),
        )}
      </nav>

      {/* Add transaction modal */}
      {showTransactionModal && (
        <AddTransactionModal
          onClose={() => setShowTransactionModal(false)}
          onAdd={handleAddTransaction}
        />
      )}
    </div>
  );
}
