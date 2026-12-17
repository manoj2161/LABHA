import { Bell, Plus, LogOut, ChevronDown } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "../common/Logo";

const links = [
  ["Dashboard", "/dashboard"],
  ["Transactions", "/transactions"],
  ["Accounts", "/accounts"],
  ["Categories", "/categories"],
  ["Budgets", "/budgets"],
  ["People & Settlements", "/settlements"],
  ["Reports", "/reports"],
  ["Settings", "/settings"],
];

export default function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <header>
      {/* Top Header */}
      <div className="bg-[#111318] text-white">
        <div className="mx-auto flex h-[52px] max-w-[1240px] items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <NavLink to="/dashboard" className="flex items-center">
            <Logo light />
          </NavLink>

          {/* Header Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/transactions")}
              className="hidden items-center gap-2 rounded px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 sm:flex"
            >
              <Plus size={14} />
              Record Entry
            </button>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => navigate("/notifications")}
              className="relative rounded p-2 text-white/80 hover:bg-white/10"
            >
              <Bell size={17} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-blue-400" />
            </button>

            <div className="hidden h-5 w-px bg-white/20 sm:block" />

            {/* User and Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 text-xs text-white/75 hover:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#34446B] font-semibold text-white">
                {user?.name?.[0]?.toUpperCase() || "A"}
              </span>

              <span className="hidden sm:inline">
                {user?.name || "Account"}
              </span>

              <LogOut size={14} />
              <ChevronDown size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden border-b border-[#DFE2E8] bg-white lg:block">
        <div className="mx-auto flex h-[46px] max-w-[1240px] items-stretch gap-7 px-6">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center border-b-2 px-1 text-[12px] font-semibold transition-colors ${
                  isActive
                    ? "border-[#1E3A8A] text-[#1E3A8A]"
                    : "border-transparent text-[#5A606E] hover:text-[#111318]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
