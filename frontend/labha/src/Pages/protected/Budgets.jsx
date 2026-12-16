import { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Target,
  Trash2,
  Wallet,
  X,
} from "lucide-react";

import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Demo budget data
const initialBudgets = [
  {
    id: 1,
    name: "Monthly Budget",
    type: "Overall",
    limit: 30000,
    spent: 18450,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    description: "Overall monthly spending limit",
  },
  {
    id: 2,
    name: "Food & Dining",
    type: "Category",
    limit: 10000,
    spent: 6500,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    description: "Groceries, restaurants and food",
  },
  {
    id: 3,
    name: "Transportation",
    type: "Category",
    limit: 5000,
    spent: 2800,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    description: "Auto, cab and public transport",
  },
  {
    id: 4,
    name: "Shopping",
    type: "Category",
    limit: 6000,
    spent: 4200,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    description: "Personal and household shopping",
  },
  {
    id: 5,
    name: "Entertainment",
    type: "Category",
    limit: 4000,
    spent: 1500,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    description: "Movies, games and activities",
  },
];

// Available categories
const categories = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Personal Care",
  "Health",
  "Education",
  "Other",
];

// Currency formatter
function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

// Date formatter
function formatDate(date) {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Calculate days remaining
function getDaysRemaining(endDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const end = new Date(`${endDate}T00:00:00`);
  const difference = Math.ceil((end - today) / (1000 * 60 * 60 * 24));

  return Math.max(difference, 0);
}

// Get budget progress information
function getBudgetStatus(budget) {
  const percentage = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;

  if (percentage >= 100) {
    return {
      label: "Budget exceeded",
      color: "bg-red-500",
      textColor: "text-red-600",
      background: "bg-red-50",
    };
  }

  if (percentage >= 80) {
    return {
      label: "Almost reached",
      color: "bg-orange-500",
      textColor: "text-orange-600",
      background: "bg-orange-50",
    };
  }

  return {
    label: "On track",
    color: "bg-green-500",
    textColor: "text-green-600",
    background: "bg-green-50",
  };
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

      <h3 className="text-2xl font-semibold text-on-surface mt-4">{amount}</h3>

      <p className="text-xs text-on-surface-variant mt-2">{description}</p>
    </div>
  );
}

// Budget card
function BudgetCard({ budget, onEdit, onDelete }) {
  const percentage = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;

  const remaining = budget.limit - budget.spent;
  const status = getBudgetStatus(budget);
  const daysRemaining = getDaysRemaining(budget.endDate);

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      {/* Card heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-semibold text-on-surface">
              {budget.name}
            </h3>

            <span className="text-xs px-2 py-1 rounded-full bg-surface-container text-on-surface-variant">
              {budget.type}
            </span>
          </div>

          <p className="text-xs text-on-surface-variant mt-2">
            {budget.description || "No description added"}
          </p>
        </div>

        <div className="relative group shrink-0">
          <button
            aria-label={`Options for ${budget.name}`}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition"
          >
            <MoreHorizontal size={20} />
          </button>

          <div className="hidden group-hover:block absolute right-0 top-8 z-20 w-32 rounded-lg border border-outline-variant bg-surface-container-lowest shadow-lg p-1">
            <button
              onClick={() => onEdit(budget)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-on-surface hover:bg-surface-container rounded-md"
            >
              <Pencil size={14} />
              Edit
            </button>

            <button
              onClick={() => onDelete(budget.id)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Spent amount */}
      <div className="mt-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-on-surface-variant">Amount spent</p>

            <p className="text-2xl font-semibold text-on-surface mt-1">
              {formatCurrency(budget.spent)}
            </p>
          </div>

          <span className={`text-sm font-semibold ${status.textColor}`}>
            {Math.round(percentage)}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden mt-4">
          <div
            className={`h-full rounded-full transition-all duration-500 ${status.color}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-3 mt-3">
          <p className="text-xs text-on-surface-variant">
            Limit: {formatCurrency(budget.limit)}
          </p>

          <p className={`text-xs font-medium ${status.textColor}`}>
            {status.label}
          </p>
        </div>
      </div>

      {/* Remaining amount */}
      <div className="flex items-center justify-between gap-3 border-t border-outline-variant mt-5 pt-4">
        <div>
          <p className="text-xs text-on-surface-variant">
            {remaining >= 0 ? "Remaining" : "Exceeded by"}
          </p>

          <p
            className={`text-sm font-semibold mt-1 ${
              remaining < 0 ? "text-red-600" : "text-on-surface"
            }`}
          >
            {formatCurrency(Math.abs(remaining))}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <CalendarDays size={15} />

          <span className="text-xs">
            {daysRemaining === 0
              ? "Period ended"
              : `${daysRemaining} days left`}
          </span>
        </div>
      </div>

      {/* Budget dates */}
      <div className="flex items-center justify-between gap-2 mt-3 text-xs text-on-surface-variant">
        <span>{formatDate(budget.startDate)}</span>
        <span>to</span>
        <span>{formatDate(budget.endDate)}</span>
      </div>
    </div>
  );
}

// Add or edit budget modal
function BudgetModal({ budget, onClose, onSave }) {
  const [name, setName] = useState(budget?.name || "");
  const [type, setType] = useState(budget?.type || "Category");
  const [limit, setLimit] = useState(budget ? String(budget.limit) : "");
  const [spent, setSpent] = useState(budget ? String(budget.spent) : "0");
  const [startDate, setStartDate] = useState(
    budget?.startDate || new Date().toISOString().slice(0, 10),
  );
  const [endDate, setEndDate] = useState(budget?.endDate || "");
  const [description, setDescription] = useState(budget?.description || "");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Please enter a budget name.");
      return;
    }

    if (!limit || Number(limit) <= 0) {
      setError("Please enter a valid budget limit.");
      return;
    }

    if (Number(spent) < 0 || Number(spent) > 1000000000) {
      setError("Please enter a valid spent amount.");
      return;
    }

    if (!startDate || !endDate || endDate < startDate) {
      setError("Please select a valid budget period.");
      return;
    }

    onSave({
      id: budget?.id,
      name: name.trim(),
      type,
      limit: Number(limit),
      spent: Number(spent),
      startDate,
      endDate,
      description: description.trim(),
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-on-surface">
              {budget ? "Edit Budget" : "Create Budget"}
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              Set a spending limit and track your progress.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Budget Type
            </label>

            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="Category">Category Budget</option>
              <option value="Overall">Overall Budget</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Budget Name
            </label>

            {type === "Category" ? (
              <select
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
              >
                <option value="">Select a category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Monthly Budget"
                required
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Budget Limit
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={limit}
              onChange={(event) => setLimit(event.target.value)}
              placeholder="Enter budget amount"
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Amount Already Spent
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              value={spent}
              onChange={(event) => setSpent(event.target.value)}
              placeholder="Enter amount spent"
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Start Date
              </label>

              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                required
                className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                End Date
              </label>

              <input
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                required
                className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Description
              <span className="font-normal text-on-surface-variant">
                {" "}
                (Optional)
              </span>
            </label>

            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Add a short description..."
              rows="3"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary resize-none"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition"
            >
              {budget ? "Save Changes" : "Create Budget"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Main Budgets page
export default function Budgets() {
  const [budgets, setBudgets] = useState(initialBudgets);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  // Calculate summary values
  const totalLimit = budgets.reduce((total, budget) => total + budget.limit, 0);

  const totalSpent = budgets.reduce((total, budget) => total + budget.spent, 0);

  const remainingBudget = totalLimit - totalSpent;

  const exceededBudgets = budgets.filter(
    (budget) => budget.spent > budget.limit,
  ).length;

  // Search and filter budgets
  const filteredBudgets = useMemo(() => {
    return budgets.filter((budget) => {
      const matchesFilter =
        activeFilter === "All" || budget.type === activeFilter;

      const matchesSearch = budget.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [budgets, activeFilter, search]);

  // Save a new or edited budget
  function handleSaveBudget(budgetData) {
    if (budgetData.id) {
      setBudgets((currentBudgets) =>
        currentBudgets.map((budget) =>
          budget.id === budgetData.id ? budgetData : budget,
        ),
      );
    } else {
      setBudgets((currentBudgets) => [
        ...currentBudgets,
        {
          ...budgetData,
          id: Date.now(),
        },
      ]);
    }

    setShowModal(false);
    setEditingBudget(null);
  }

  // Delete a budget
  function handleDeleteBudget(id) {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this budget?",
    );

    if (!shouldDelete) return;

    setBudgets((currentBudgets) =>
      currentBudgets.filter((budget) => budget.id !== id),
    );
  }

  // Open edit modal
  function openEditModal(budget) {
    setEditingBudget(budget);
    setShowModal(true);
  }

  // Open create modal
  function openCreateModal() {
    setEditingBudget(null);
    setShowModal(true);
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">Budgets</h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Plan your spending and stay in control of your money.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition active:scale-95"
          >
            <Plus size={17} />
            Create Budget
          </button>
        </div>
      </ScrollReveal>

      {/* Budget summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <ScrollReveal delay={100}>
          <SummaryCard
            title="Total Budget"
            amount={formatCurrency(totalLimit)}
            description="Combined budget limits"
            icon={Target}
            color="bg-blue-100 text-blue-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <SummaryCard
            title="Total Spent"
            amount={formatCurrency(totalSpent)}
            description="Combined spending recorded"
            icon={CircleDollarSign}
            color="bg-orange-100 text-orange-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <SummaryCard
            title="Remaining Budget"
            amount={formatCurrency(remainingBudget)}
            description="Budget limit minus spending"
            icon={Wallet}
            color="bg-green-100 text-green-600"
          />
        </ScrollReveal>
      </section>

      {/* Budget alert */}
      <ScrollReveal delay={100}>
        {exceededBudgets > 0 ? (
          <div className="flex items-start gap-3 p-4 rounded-xl border border-red-200 bg-red-50">
            <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />

            <div>
              <p className="text-sm font-semibold text-red-700">
                Budget limit exceeded
              </p>

              <p className="text-xs text-red-600 mt-1">
                {exceededBudgets} budget
                {exceededBudgets > 1 ? "s have" : " has"} exceeded the set
                spending limit.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3 p-4 rounded-xl border border-green-200 bg-green-50">
            <CheckCircle2
              size={20}
              className="text-green-600 shrink-0 mt-0.5"
            />

            <div>
              <p className="text-sm font-semibold text-green-700">
                Your budgets are being tracked
              </p>

              <p className="text-xs text-green-600 mt-1">
                Keep an eye on your spending to stay within your limits.
              </p>
            </div>
          </div>
        )}
      </ScrollReveal>

      {/* Budget list */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          {/* Section heading and search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-on-surface">
                Your Budgets
              </h2>

              <p className="text-sm text-on-surface-variant mt-1">
                {budgets.length} budgets created
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search budgets..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
            {["All", "Overall", "Category"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  activeFilter === filter
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Budget cards */}
          {filteredBudgets.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredBudgets.map((budget, index) => (
                <ScrollReveal key={budget.id} delay={Math.min(index * 80, 320)}>
                  <BudgetCard
                    budget={budget}
                    onEdit={openEditModal}
                    onDelete={handleDeleteBudget}
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mx-auto text-on-surface-variant">
                <Target size={25} />
              </div>

              <h3 className="text-base font-semibold text-on-surface mt-4">
                No budgets found
              </h3>

              <p className="text-sm text-on-surface-variant mt-1">
                Try changing your search or filter.
              </p>

              <button
                onClick={openCreateModal}
                className="mt-4 text-sm text-primary font-medium hover:underline"
              >
                Create your first budget
              </button>
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* Budget tip */}
      <ScrollReveal delay={150}>
        <div className="flex items-start gap-3 p-4 rounded-xl border border-outline-variant bg-surface-container-low">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-primary-container text-primary flex items-center justify-center">
            <Target size={18} />
          </div>

          <div>
            <p className="text-sm font-medium text-on-surface">
              A useful budgeting habit
            </p>

            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Set realistic spending limits for each category and review your
              progress regularly. Your budgets will eventually update
              automatically as you record transactions.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Create / Edit modal */}
      {showModal && (
        <BudgetModal
          budget={editingBudget}
          onClose={() => {
            setShowModal(false);
            setEditingBudget(null);
          }}
          onSave={handleSaveBudget}
        />
      )}
    </div>
  );
}
