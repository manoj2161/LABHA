import { useState } from "react";
import { Wallet, ShoppingBag, X, TrendingUp, TrendingDown } from "lucide-react";

const expenseCategories = [
  "Groceries",
  "Food & Dining",
  "Transportation",
  "Utilities",
  "Shopping",
  "Entertainment",
  "Healthcare",
  "Education",
  "Personal Care",
  "Other",
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investments",
  "Gifts",
  "Refunds",
  "Interest",
  "Other",
];

const accounts = ["HDFC Bank", "Cash", "UPI Wallet"];

export default function AddTransactionModal({ onClose, onAdd }) {
  const today = new Date().toLocaleDateString("en-CA");

  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Groceries");
  const [account, setAccount] = useState("HDFC Bank");
  const [date, setDate] = useState(today);
  const [notes, setNotes] = useState("");

  const isIncome = type === "income";
  const categories = isIncome ? incomeCategories : expenseCategories;

  function handleTypeChange(newType) {
    setType(newType);
    setCategory(newType === "income" ? "Salary" : "Groceries");
    setTitle("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      return;
    }

    const transaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      account,
      date,
      type,
      notes,
      icon: isIncome ? Wallet : ShoppingBag,
    };

    onAdd(transaction);
    onClose();
  }

  const inputClass =
    "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-text outline-none transition focus:border-primary";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto scrollbar-hide rounded-2xl border border-line bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <h2 className="text-xl font-bold text-text">
              {isIncome ? "Add Income" : "Add Expense"}
            </h2>

            <p className="mt-1 text-sm text-muted">
              {isIncome
                ? "Record money received into your accounts."
                : "Record money spent from your accounts."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          {/* Transaction Type */}
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-background p-1.5">
            <button
              type="button"
              onClick={() => handleTypeChange("expense")}
              className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                !isIncome
                  ? "bg-red-500 text-white shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              <TrendingDown size={17} />
              Expense
            </button>

            <button
              type="button"
              onClick={() => handleTypeChange("income")}
              className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                isIncome
                  ? "bg-green-600 text-white shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              <TrendingUp size={17} />
              Income
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Income Amount" : "Expense Amount"}
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">
                ₹
              </span>

              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className={`${inputClass} pl-9 text-lg font-semibold`}
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Income Source" : "Expense Name"}
            </label>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                isIncome ? "e.g. Monthly salary" : "e.g. Grocery shopping"
              }
              className={inputClass}
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Income Category" : "Expense Category"}
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Account */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Deposit Into Account" : "Paid From Account"}
            </label>

            <select
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className={inputClass}
            >
              {accounts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Received Date" : "Expense Date"}
            </label>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Notes */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              Notes (Optional)
            </label>

            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isIncome
                  ? "Add details about this income..."
                  : "Add details about this expense..."
              }
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-text transition hover:bg-background"
            >
              Cancel
            </button>

            <button
              type="submit"
              className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold text-white transition ${
                isIncome
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {isIncome ? "Add Income" : "Add Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
