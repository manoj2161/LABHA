import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight } from "lucide-react";

export default function TransactionTable({ transactions }) {
  if (!transactions.length) return <p className="py-8 text-center text-sm text-[#5A606E]">No transactions found.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] text-left">
        <thead><tr className="border-b border-[#DFE2E8] text-[11px] uppercase tracking-wide text-[#737987]"><th className="pb-3 font-semibold">Description</th><th className="pb-3 font-semibold">Category</th><th className="pb-3 font-semibold">Account</th><th className="pb-3 font-semibold">Date</th><th className="pb-3 text-right font-semibold">Amount</th></tr></thead>
        <tbody>{transactions.map((item) => {
          const income = item.type === "Income";
          const Icon = income ? ArrowDownLeft : item.type === "Transfer" ? ArrowLeftRight : ArrowUpRight;
          return <tr key={item.id} className="border-b border-[#ECEEF2] last:border-0">
            <td className="py-3.5"><div className="flex items-center gap-2.5"><span className={`flex h-8 w-8 items-center justify-center rounded-full ${income ? "bg-[#DCFCE7] text-[#15803D]" : "bg-[#E8EEFC] text-[#1E3A8A]"}`}><Icon size={15} /></span><span className="text-[13px] font-semibold">{item.title}</span></div></td>
            <td className="py-3.5 text-xs text-[#5A606E]">{item.category}</td><td className="py-3.5 text-xs text-[#5A606E]">{item.account}</td><td className="py-3.5 text-xs text-[#5A606E]">{item.date}</td>
            <td className={`tabular py-3.5 text-right text-[13px] font-semibold ${income ? "text-[#15803D]" : "text-[#111318]"}`}>{income ? "+" : "−"}₹{item.amount.toLocaleString("en-IN")}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
  );
}