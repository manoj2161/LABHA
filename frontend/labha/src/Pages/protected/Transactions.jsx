import { useEffect, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Car,
  ChevronDown,
  Coffee,
  Filter,
  Plus,
  Search,
  ShoppingBag,
  Utensils,
  Wallet,
  Zap,
} from "lucide-react";

import ScrollReveal from "../../components/common/ScrollReveal.jsx";
import AddTransactionModal from "../../components/transactions/AddTransactionModal.jsx";

// Demo transactions
const initialTransactions = [
  {
    id: 1,
    title: "Monthly Salary",
    category: "Salary",
    account: "HDFC Bank",
    date: "2026-12-16",
    amount: 35000,
    type: "income",
    icon: Wallet,
  },
  {
    id: 2,
    title: "Grocery Shopping",
    category: "Groceries",
    account: "Cash",
    date: "2026-12-16",
    amount: 1250,
    type: "expense",
    icon: ShoppingBag,
  },
  {
    id: 3,
    title: "Electricity Bill",
    category: "Utilities",
    account: "HDFC Bank",
    date: "2026-12-15",
    amount: 1800,
    type: "expense",
    icon: Zap,
  },
  {
    id: 4,
    title: "Restaurant",
    category: "Food & Dining",
    account: "UPI Wallet",
    date: "2026-12-15",
    amount: 650,
    type: "expense",
    icon: Utensils,
  },
  {
    id: 5,
    title: "Cab Booking",
    category: "Transportation",
    account: "UPI Wallet",
    date: "2026-12-14",
    amount: 350,
    type: "expense",
    icon: Car,
  },
  {
    id: 6,
    title: "Coffee",
    category: "Food & Dining",
    account: "Cash",
    date: "2026-12-13",
    amount: 120,
    type: "expense",
    icon: Coffee,
  },
];

const categories = [
  "Salary",
  "Groceries",
  "Food & Dining",
  "Transportation",
  "Utilities",
  "Shopping",
  "Entertainment",
  "Other",
];

// Currency formatter
function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

// Date formatter
function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Summary card
function SummaryCard({ title, amount, description, icon: Icon, color }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">{title}</p>

        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-on-surface mt-4">
        {formatCurrency(amount)}
      </h2>

      <p className="text-xs text-on-surface-variant mt-2">{description}</p>
    </div>
  );
}

// Transaction row
function TransactionRow({ transaction }) {
  const Icon = transaction.icon || ShoppingBag;

  return (
    <div className="flex items-center justify-between gap-3 py-4 border-b border-outline-variant last:border-0 hover:bg-surface-container-low transition-colors duration-200 px-2 rounded-lg">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
            transaction.type === "income"
              ? "bg-green-100 text-green-600"
              : "bg-primary-container text-primary"
          }`}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-on-surface truncate">
            {transaction.title}
          </p>

          <p className="text-xs text-on-surface-variant mt-1">
            {transaction.category} · {transaction.account}
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <p
          className={`text-sm font-semibold ${
            transaction.type === "income" ? "text-green-600" : "text-on-surface"
          }`}
        >
          {transaction.type === "income" ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>

        <p className="text-xs text-on-surface-variant mt-1">
          {formatDate(transaction.date)}
        </p>
      </div>
    </div>
  );
}

// Transactions page
export default function Transactions() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  // Listen for transactions added through the header.
  useEffect(() => {
    const pending = JSON.parse(
      localStorage.getItem("labha-pending-transactions") || "[]",
    );

    if (pending.length > 0) {
      const formatted = pending.map((item) => ({
        ...item,
        icon: item.type === "income" ? Wallet : ShoppingBag,
      }));

      setTransactions((previous) => {
        const existingIds = new Set(previous.map((item) => item.id));
        const newItems = formatted.filter((item) => !existingIds.has(item.id));

        return [...newItems, ...previous];
      });

      localStorage.removeItem("labha-pending-transactions");
    }

    function handleHeaderTransaction(event) {
      const transaction = {
        ...event.detail,
        icon: event.detail.type === "income" ? Wallet : ShoppingBag,
      };

      setTransactions((previous) => [transaction, ...previous]);

      const pending = JSON.parse(
        localStorage.getItem("labha-pending-transactions") || "[]",
      );

      localStorage.setItem(
        "labha-pending-transactions",
        JSON.stringify(pending.filter((item) => item.id !== transaction.id)),
      );
    }

    window.addEventListener("labha:transaction-added", handleHeaderTransaction);

    return () => {
      window.removeEventListener(
        "labha:transaction-added",
        handleHeaderTransaction,
      );
    };
  }, []);

  // Calculate summary
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  // Search and filters
  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesType = typeFilter === "all" || item.type === typeFilter;

    const matchesCategory =
      categoryFilter === "all" || item.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  // Add transaction from the Transactions page modal.
  function handleAddTransaction(transaction) {
    setTransactions((previous) => [transaction, ...previous]);
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">
              Transactions
            </h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Track and manage all your income and expenses.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-all duration-200 active:scale-95"
          >
            <Plus size={18} />
            Add Transaction
          </button>
        </div>
      </ScrollReveal>

      {/* Summary cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <ScrollReveal delay={100}>
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            description="All recorded income"
            icon={ArrowDownLeft}
            color="bg-green-100 text-green-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <SummaryCard
            title="Total Expenses"
            amount={totalExpenses}
            description="All recorded expenses"
            icon={ArrowUpRight}
            color="bg-red-100 text-red-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <SummaryCard
            title="Net Balance"
            amount={netBalance}
            description="Income minus expenses"
            icon={Wallet}
            color="bg-primary-container text-primary"
          />
        </ScrollReveal>
      </section>

      {/* Transaction list */}
      <ScrollReveal delay={150}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-semibold text-on-surface">
                All Transactions
              </h2>

              <p className="text-sm text-on-surface-variant mt-1">
                {filteredTransactions.length} transactions found
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search transactions..."
                  className="w-full sm:w-56 pl-9 pr-3 py-2.5 border border-outline-variant rounded-lg text-sm bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Type filter */}
              <div className="relative">
                <Filter
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
                />

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full sm:w-36 pl-9 pr-8 py-2.5 border border-outline-variant rounded-lg text-sm bg-surface appearance-none"
                >
                  <option value="all">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expenses</option>
                </select>

                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant"
                />
              </div>

              {/* Category filter */}
              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full sm:w-40 px-3 py-2.5 pr-8 border border-outline-variant rounded-lg text-sm bg-surface appearance-none"
                >
                  <option value="all">All Categories</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant"
                />
              </div>
            </div>
          </div>

          {/* Transaction rows */}
          <div>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction, index) => (
                <ScrollReveal
                  key={transaction.id}
                  delay={Math.min(index * 60, 300)}
                >
                  <TransactionRow transaction={transaction} />
                </ScrollReveal>
              ))
            ) : (
              <div className="py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-3">
                  <Search size={21} className="text-on-surface-variant" />
                </div>

                <p className="font-medium text-on-surface">
                  No transactions found
                </p>

                <p className="text-sm text-on-surface-variant mt-1">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>

      {/* Shared Add Transaction Modal */}
      {showModal && (
        <AddTransactionModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddTransaction}
        />
      )}
    </div>
  );
}
