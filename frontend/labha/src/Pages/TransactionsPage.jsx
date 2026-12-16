import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import PageTitle from "../components/common/PageTitle";
import StatCard from "../components/common/StatCard";
import SectionCard from "../components/common/SectionCard";
import TransactionTable from "../components/common/TransactionTable";
import TransactionModal from "../components/common/TransactionModal";
import { useFinance } from "../context/FinanceContext";

export default function TransactionsPage() {
  const { transactions } = useFinance(); const [query,setQuery]=useState(""); const [type,setType]=useState("All Types"); const [show,setShow]=useState(false);
  const filtered=useMemo(()=>transactions.filter(t=>(t.title.toLowerCase().includes(query.toLowerCase())||t.category.toLowerCase().includes(query.toLowerCase()))&&(type==="All Types"||t.type===type)),[transactions,query,type]);
  return <div className="fade-in"><PageTitle title="Transactions" subtitle="Review and manage all your money movements." action={<button onClick={()=>setShow(true)} className="btn-primary"><Plus size={15}/> Add Transaction</button>}/><div className="grid gap-3 sm:grid-cols-3"><StatCard label="Total Transactions" value="142" note="December 2026"/><StatCard label="Total Income" value="+₹1,12,500" note="4 inflows this month"/><StatCard label="Total Expenses" value="−₹48,320" note="131 outflows"/></div><div className="mt-5"><SectionCard title="All Transactions"><div className="mb-4 flex flex-col gap-2 sm:flex-row"><div className="relative flex-1"><Search size={15} className="absolute left-3 top-3 text-[#737987]"/><input className="field pl-9" placeholder="Search by transaction description" value={query} onChange={e=>setQuery(e.target.value)}/></div><select className="field sm:w-44" value={type} onChange={e=>setType(e.target.value)}><option>All Types</option><option>Income</option><option>Expense</option><option>Transfer</option></select><button className="btn-secondary"><SlidersHorizontal size={14}/> Filters</button></div><div className="mb-4 flex flex-wrap gap-2 text-[11px] text-[#5A606E]"><span className="rounded border border-[#DFE2E8] bg-[#FAFBFD] px-2.5 py-1.5">December 2026</span><span className="rounded border border-[#DFE2E8] bg-[#FAFBFD] px-2.5 py-1.5">All Categories</span><span className="rounded border border-[#DFE2E8] bg-[#FAFBFD] px-2.5 py-1.5">All Accounts</span></div><TransactionTable transactions={filtered}/></SectionCard></div>{show&&<TransactionModal onClose={()=>setShow(false)}/>}</div>;
}