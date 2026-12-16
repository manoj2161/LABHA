import { useState } from "react";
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
} from "lucide-react";

import Logo from "../common/Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import AddTransactionModal from "../transactions/AddTransactionModal.jsx";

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

const initialNotifications = [
  {
    id: 1,
    title: "Budget warning",
    message: "You have used 85% of your Food & Dining budget.",
    time: "10 minutes ago",
    type: "budget",
    read: false,
  },
  {
    id: 2,
    title: "Upcoming payment",
    message: "Your electricity bill payment is due soon.",
    time: "2 hours ago",
    type: "payment",
    read: false,
  },
  {
    id: 3,
    title: "Transaction recorded",
    message: "Your recent transaction was added successfully.",
    time: "Yesterday",
    type: "transaction",
    read: true,
  },
  {
    id: 4,
    title: "Low balance alert",
    message: "Your Cash account balance is getting low.",
    time: "Yesterday",
    type: "warning",
    read: true,
  },
];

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

function NotificationPanel({ notifications, setNotifications, onClose }) {
  const unreadCount = notifications.filter((item) => !item.read).length;

  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true })),
    );
  }

  function markAsRead(id) {
    setNotifications((previous) =>
      previous.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }

  function getNotificationIcon(type) {
    if (type === "budget") return AlertTriangle;
    if (type === "payment") return CalendarClock;
    if (type === "transaction") return Wallet;
    return AlertTriangle;
  }

  return (
    <div className="absolute right-0 top-11 w-[min(360px,calc(100vw-24px))] bg-surface-container-lowest text-on-surface border border-outline-variant rounded-xl shadow-xl z-50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
        <div>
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
          className="p-1.5 rounded-lg hover:bg-surface-container"
        >
          <X size={18} />
        </button>
      </div>

      {unreadCount > 0 && (
        <div className="flex justify-end px-4 py-2 border-b border-outline-variant">
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-1.5 text-xs font-medium text-primary hover:opacity-75"
          >
            <CheckCheck size={15} />
            Mark all as read
          </button>
        </div>
      )}

      <div className="max-h-[420px] overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map((item) => {
            const Icon = getNotificationIcon(item.type);

            return (
              <button
                key={item.id}
                onClick={() => markAsRead(item.id)}
                className={`w-full text-left flex gap-3 px-4 py-3 border-b border-outline-variant last:border-0 hover:bg-surface-container transition-colors ${
                  !item.read ? "bg-primary/5" : ""
                }`}
              >
                <div className="w-9 h-9 shrink-0 rounded-full bg-primary-container text-primary flex items-center justify-center">
                  <Icon size={17} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">{item.title}</p>

                    {!item.read && (
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    )}
                  </div>

                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    {item.message}
                  </p>

                  <p className="text-[11px] text-on-surface-variant mt-2">
                    {item.time}
                  </p>
                </div>
              </button>
            );
          })
        ) : (
          <div className="py-10 text-center">
            <Bell size={25} className="mx-auto text-on-surface-variant mb-2" />
            <p className="text-sm font-medium">No notifications</p>
            <p className="text-xs text-on-surface-variant mt-1">
              New updates will appear here.
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-outline-variant px-4 py-3">
        <p className="text-center text-xs text-on-surface-variant">
          LABHA notifications
        </p>
      </div>
    </div>
  );
}

export default function AppLayout() {
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const totalBalance = 32450;

  const formattedBalance = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(totalBalance);

  function handleAddTransaction(transaction) {
    const pending = JSON.parse(
      localStorage.getItem("labha-pending-transactions") || "[]",
    );

    localStorage.setItem(
      "labha-pending-transactions",
      JSON.stringify([...pending, transaction]),
    );

    window.dispatchEvent(
      new CustomEvent("labha:transaction-added", {
        detail: transaction,
      }),
    );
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

                  {notifications.some((item) => !item.read) && (
                    <span className="w-2 h-2 rounded-full bg-primary-container absolute top-1 right-1" />
                  )}
                </button>

                {showNotifications && (
                  <NotificationPanel
                    notifications={notifications}
                    setNotifications={setNotifications}
                    onClose={() => setShowNotifications(false)}
                  />
                )}
              </div>

              <UserMenu />
            </div>
          </div>
        </div>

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

      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 md:px-6 py-6 pb-24 md:pb-8">
        <Outlet />
      </main>

      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest border-t border-outline-variant px-2 pb-2 grid grid-cols-5"
      >
        {TABS.filter((tab) => tab.icon).map(
          ({ to, mobileLabel, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 pt-2 border-t-2 transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-on-surface-variant"
                }`
              }
            >
              <Icon size={20} />
              <span className="text-label-md">{mobileLabel}</span>
            </NavLink>
          ),
        )}
      </nav>

      {showTransactionModal && (
        <AddTransactionModal
          onClose={() => setShowTransactionModal(false)}
          onAdd={handleAddTransaction}
        />
      )}
    </div>
  );
}
