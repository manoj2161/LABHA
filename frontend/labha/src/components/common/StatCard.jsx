import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

export default function StatCard({ label, value, note, trend, dark = false, icon }) {
  const Icon = icon || Wallet;
  return (
    <div className={`surface p-4 ${dark ? "bg-[#111318] text-white border-[#111318]" : ""}`}>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium ${dark ? "text-white/65" : "text-[#5A606E]"}`}>{label}</span>
        <Icon size={17} className={dark ? "text-white/70" : "text-[#5A606E]"} />
      </div>
      <p className={`tabular mt-3 text-[25px] font-semibold tracking-tight ${dark ? "text-white" : "text-[#111318]"}`}>{value}</p>
      <div className="mt-2 flex items-center gap-1 text-xs">
        {trend && (trend.startsWith("+") ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />)}
        <span className={dark ? "text-white/65" : "text-[#5A606E]"}>{note}</span>
      </div>
    </div>
  );
}