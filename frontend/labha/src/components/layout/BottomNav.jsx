import { LayoutDashboard, ReceiptText, Wallet, PieChart, Users, ChartNoAxesCombined, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  ["Dashboard", "/app/dashboard", LayoutDashboard],
  ["Activity", "/app/transactions", ReceiptText],
  ["Accounts", "/app/accounts", Wallet],
  ["Budgets", "/app/budgets", PieChart],
  ["People", "/app/people", Users],
  ["Reports", "/app/reports", ChartNoAxesCombined],
  ["Settings", "/app/settings", Settings],
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-7 border-t border-[#DFE2E8] bg-white lg:hidden">
      {items.map(([label, path, Icon]) => <NavLink key={path} to={path} className={({ isActive }) => `flex min-w-0 flex-col items-center gap-1 border-t-2 py-2 text-[9px] font-medium ${isActive ? "border-[#1E3A8A] text-[#1E3A8A]" : "border-transparent text-[#737987]"}`}><Icon size={17} /><span className="truncate">{label}</span></NavLink>)}
    </nav>
  );
}