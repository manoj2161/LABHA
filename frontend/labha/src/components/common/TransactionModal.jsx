import { useState } from "react";
import { X } from "lucide-react";
import { useFinance } from "../../context/FinanceContext";

export default function TransactionModal({ onClose }) {
  const { addTransaction, accounts } = useFinance();
  const [form, setForm] = useState({ title: "", amount: "", type: "Expense", category: "Food", account: accounts[0]?.name || "" });
  function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) return;
    addTransaction({ ...form, amount: Number(form.amount) });
    onClose();
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/50 p-4">
    <form onSubmit={submit} className="w-full max-w-md rounded-lg border border-[#DFE2E8] bg-white p-5 shadow-xl">
      <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold">Add Transaction</h2><button type="button" onClick={onClose}><X size={19} /></button></div>
      <div className="grid grid-cols-2 gap-3">
        <label className="col-span-2"><span className="label">Description</span><input className="field" placeholder="e.g. Grocery shopping" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></label>
        <label><span className="label">Amount (₹)</span><input type="number" min="1" className="field" placeholder="0" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required /></label>
        <label><span className="label">Type</span><select className="field" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Expense</option><option>Income</option><option>Transfer</option></select></label>
        <label><span className="label">Category</span><select className="field" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{["Food","Transportation","Shopping","Bills","Personal Care","Salary"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label><span className="label">Account</span><select className="field" value={form.account} onChange={e => setForm({ ...form, account: e.target.value })}>{accounts.map(x => <option key={x.id}>{x.name}</option>)}</select></label>
      </div>
      <div className="mt-6 flex justify-end gap-2"><button type="button" className="btn-secondary" onClick={onClose}>Cancel</button><button className="btn-primary">Save Transaction</button></div>
    </form>
  </div>;
}