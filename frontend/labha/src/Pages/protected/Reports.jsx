import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Download,
  FileText,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Demo transaction data
// Replace this data with API data when backend integration is ready.
const transactions = [
  {
    id: 1,
    title: "Monthly Salary",
    type: "Income",
    amount: 45000,
    category: "Salary",
    subcategory: "Monthly Salary",
    account: "HDFC Bank",
    date: "2026-12-01",
    essential: true,
  },
  {
    id: 2,
    title: "Grocery Shopping",
    type: "Expense",
    amount: 2400,
    category: "Food",
    subcategory: "Groceries",
    account: "HDFC Bank",
    date: "2026-12-02",
    essential: true,
  },
  {
    id: 3,
    title: "Office Cab",
    type: "Expense",
    amount: 450,
    category: "Transportation",
    subcategory: "Cab",
    account: "UPI Wallet",
    date: "2026-12-03",
    essential: true,
  },
  {
    id: 4,
    title: "Electricity Bill",
    type: "Expense",
    amount: 1200,
    category: "Bills",
    subcategory: "Electricity",
    account: "HDFC Bank",
    date: "2026-12-04",
    essential: true,
  },
  {
    id: 5,
    title: "Restaurant",
    type: "Expense",
    amount: 850,
    category: "Food",
    subcategory: "Dining Out",
    account: "UPI Wallet",
    date: "2026-12-05",
    essential: false,
  },
  {
    id: 6,
    title: "Freelance Project",
    type: "Income",
    amount: 8000,
    category: "Freelance",
    subcategory: "Web Development",
    account: "HDFC Bank",
    date: "2026-12-06",
    essential: false,
  },
  {
    id: 7,
    title: "Mobile Recharge",
    type: "Expense",
    amount: 899,
    category: "Bills",
    subcategory: "Mobile",
    account: "UPI Wallet",
    date: "2026-12-07",
    essential: true,
  },
  {
    id: 8,
    title: "New Shoes",
    type: "Expense",
    amount: 2200,
    category: "Shopping",
    subcategory: "Clothing",
    account: "HDFC Bank",
    date: "2026-12-08",
    essential: false,
  },
  {
    id: 9,
    title: "Auto Fare",
    type: "Expense",
    amount: 300,
    category: "Transportation",
    subcategory: "Auto",
    account: "Physical Cash",
    date: "2026-12-09",
    essential: true,
  },
  {
    id: 10,
    title: "Lunch",
    type: "Expense",
    amount: 450,
    category: "Food",
    subcategory: "Lunch",
    account: "UPI Wallet",
    date: "2026-12-10",
    essential: true,
  },
  {
    id: 11,
    title: "Movie Tickets",
    type: "Expense",
    amount: 600,
    category: "Entertainment",
    subcategory: "Movies",
    account: "UPI Wallet",
    date: "2026-12-11",
    essential: false,
  },
  {
    id: 12,
    title: "Medicine",
    type: "Expense",
    amount: 350,
    category: "Healthcare",
    subcategory: "Medicine",
    account: "Physical Cash",
    date: "2026-12-12",
    essential: true,
  },
  {
    id: 13,
    title: "Snacks",
    type: "Expense",
    amount: 250,
    category: "Food",
    subcategory: "Snacks",
    account: "Physical Cash",
    date: "2026-12-13",
    essential: false,
  },
  {
    id: 14,
    title: "Internet Bill",
    type: "Expense",
    amount: 799,
    category: "Bills",
    subcategory: "Internet",
    account: "HDFC Bank",
    date: "2026-12-14",
    essential: true,
  },
  {
    id: 15,
    title: "Shopping",
    type: "Expense",
    amount: 1800,
    category: "Shopping",
    subcategory: "Accessories",
    account: "UPI Wallet",
    date: "2026-12-15",
    essential: false,
  },
  {
    id: 16,
    title: "Office Transport",
    type: "Expense",
    amount: 180,
    category: "Transportation",
    subcategory: "Auto",
    account: "Physical Cash",
    date: "2026-12-16",
    essential: true,
  },

  {
    id: 17,
    title: "Monthly Salary",
    type: "Income",
    amount: 42000,
    category: "Salary",
    subcategory: "Monthly Salary",
    account: "HDFC Bank",
    date: "2026-11-01",
    essential: true,
  },
  {
    id: 18,
    title: "Groceries",
    type: "Expense",
    amount: 3200,
    category: "Food",
    subcategory: "Groceries",
    account: "HDFC Bank",
    date: "2026-11-05",
    essential: true,
  },
  {
    id: 19,
    title: "Electricity Bill",
    type: "Expense",
    amount: 1100,
    category: "Bills",
    subcategory: "Electricity",
    account: "HDFC Bank",
    date: "2026-11-08",
    essential: true,
  },
  {
    id: 20,
    title: "Restaurant",
    type: "Expense",
    amount: 1200,
    category: "Food",
    subcategory: "Dining Out",
    account: "UPI Wallet",
    date: "2026-11-12",
    essential: false,
  },
  {
    id: 21,
    title: "Shopping",
    type: "Expense",
    amount: 3500,
    category: "Shopping",
    subcategory: "Clothing",
    account: "UPI Wallet",
    date: "2026-11-17",
    essential: false,
  },
  {
    id: 22,
    title: "Freelance Project",
    type: "Income",
    amount: 5000,
    category: "Freelance",
    subcategory: "Web Development",
    account: "HDFC Bank",
    date: "2026-11-20",
    essential: false,
  },
  {
    id: 23,
    title: "Transportation",
    type: "Expense",
    amount: 1400,
    category: "Transportation",
    subcategory: "Cab",
    account: "UPI Wallet",
    date: "2026-11-25",
    essential: true,
  },

  {
    id: 24,
    title: "Monthly Salary",
    type: "Income",
    amount: 40000,
    category: "Salary",
    subcategory: "Monthly Salary",
    account: "HDFC Bank",
    date: "2026-10-01",
    essential: true,
  },
  {
    id: 25,
    title: "Groceries",
    type: "Expense",
    amount: 2800,
    category: "Food",
    subcategory: "Groceries",
    account: "HDFC Bank",
    date: "2026-10-06",
    essential: true,
  },
  {
    id: 26,
    title: "Shopping",
    type: "Expense",
    amount: 2500,
    category: "Shopping",
    subcategory: "Clothing",
    account: "UPI Wallet",
    date: "2026-10-15",
    essential: false,
  },
  {
    id: 27,
    title: "Internet Bill",
    type: "Expense",
    amount: 799,
    category: "Bills",
    subcategory: "Internet",
    account: "HDFC Bank",
    date: "2026-10-20",
    essential: true,
  },
];

// Monthly chart data
const monthlyData = [
  { month: "Jul", income: 38000, expense: 18000 },
  { month: "Aug", income: 40000, expense: 21000 },
  { month: "Sep", income: 41000, expense: 19000 },
  { month: "Oct", income: 40000, expense: 8600 },
  { month: "Nov", income: 47000, expense: 10400 },
  { month: "Dec", income: 53000, expense: 11728 },
];

const formatCurrency = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// Summary card
function SummaryCard({
  title,
  amount,
  description,
  icon: Icon,
  color,
  positive,
}) {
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

      <h3 className="text-2xl font-semibold text-on-surface mt-4">
        {formatCurrency(amount)}
      </h3>

      <p className="text-xs text-on-surface-variant mt-2">{description}</p>
    </div>
  );
}

// Horizontal progress bar
function ProgressBar({ percentage, color = "bg-primary" }) {
  return (
    <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
      <div
        className={`h-full rounded-full ${color} transition-all duration-500`}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
}

// Category breakdown row
function CategoryRow({ category, amount, percentage, color }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${color}`} />
          <span className="text-sm text-on-surface truncate">{category}</span>
        </div>

        <div className="text-right shrink-0">
          <span className="text-sm font-semibold text-on-surface">
            {formatCurrency(amount)}
          </span>

          <span className="text-xs text-on-surface-variant ml-2">
            {percentage.toFixed(1)}%
          </span>
        </div>
      </div>

      <ProgressBar percentage={percentage} color={color} />
    </div>
  );
}

// Income and expense comparison chart
function CashFlowChart({ data }) {
  const maxValue = Math.max(
    ...data.map((item) => Math.max(item.income, item.expense)),
    1,
  );

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-base font-semibold text-on-surface">
            Income vs Expenses
          </h2>

          <p className="text-xs text-on-surface-variant mt-1">
            Monthly cash flow overview
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            Income
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-400" />
            Expenses
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3 h-52 border-b border-outline-variant pb-2">
        {data.map((item) => (
          <div
            key={item.month}
            className="flex-1 h-full flex flex-col justify-end items-center"
          >
            <div className="flex items-end justify-center gap-1.5 w-full h-full">
              <div
                title={`Income: ${formatCurrency(item.income)}`}
                className="w-full max-w-6 rounded-t-md bg-primary transition-all duration-500 hover:opacity-75"
                style={{ height: `${(item.income / maxValue) * 100}%` }}
              />

              <div
                title={`Expenses: ${formatCurrency(item.expense)}`}
                className="w-full max-w-6 rounded-t-md bg-orange-400 transition-all duration-500 hover:opacity-75"
                style={{ height: `${(item.expense / maxValue) * 100}%` }}
              />
            </div>

            <span className="text-xs text-on-surface-variant mt-3">
              {item.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Daily spending chart
function DailySpendingChart({ data }) {
  const maxValue = Math.max(...data.map((item) => item.amount), 1);

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
      <div className="mb-6">
        <h2 className="text-base font-semibold text-on-surface">
          Daily Spending
        </h2>

        <p className="text-xs text-on-surface-variant mt-1">
          Expense activity during the selected period
        </p>
      </div>

      {data.length > 0 ? (
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.date} className="flex items-center gap-3">
              <span className="w-14 shrink-0 text-xs text-on-surface-variant">
                {new Date(`${item.date}T00:00:00`).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}
              </span>

              <div className="flex-1">
                <ProgressBar
                  percentage={(item.amount / maxValue) * 100}
                  color="bg-primary"
                />
              </div>

              <span className="w-20 text-right text-xs font-medium text-on-surface">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-on-surface-variant text-center py-8">
          No spending data for this period.
        </p>
      )}
    </div>
  );
}

// Account breakdown row
function AccountRow({ account, amount, percentage }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center gap-3">
        <span className="text-sm text-on-surface">{account}</span>

        <span className="text-sm font-semibold text-on-surface">
          {formatCurrency(amount)}
        </span>
      </div>

      <ProgressBar percentage={percentage} color="bg-primary" />
    </div>
  );
}

// Main Reports page
export default function Reports() {
  const [period, setPeriod] = useState("This Month");
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState("2026-12-16");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Calculate date range based on selected period
  const dateRange = useMemo(() => {
    const today = new Date(2026, 11, 16);

    if (period === "This Month") {
      return {
        start: "2026-12-01",
        end: "2026-12-16",
      };
    }

    if (period === "Last Month") {
      return {
        start: "2026-11-01",
        end: "2026-11-30",
      };
    }

    if (period === "Last 7 Days") {
      const start = new Date(today);
      start.setDate(today.getDate() - 6);

      return {
        start: start.toISOString().slice(0, 10),
        end: "2026-12-16",
      };
    }

    if (period === "Last 30 Days") {
      const start = new Date(today);
      start.setDate(today.getDate() - 29);

      return {
        start: start.toISOString().slice(0, 10),
        end: "2026-12-16",
      };
    }

    return {
      start: startDate,
      end: endDate,
    };
  }, [period, startDate, endDate]);

  // Apply date and category filters
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesDate =
        transaction.date >= dateRange.start &&
        transaction.date <= dateRange.end;

      const matchesCategory =
        categoryFilter === "All" || transaction.category === categoryFilter;

      return matchesDate && matchesCategory;
    });
  }, [dateRange, categoryFilter]);

  // Only ordinary income and expenses belong in these totals.
  // Transfers, lending, borrowing and repayments are not income/expense.
  const incomeTransactions = filteredTransactions.filter(
    (item) => item.type === "Income",
  );

  const expenseTransactions = filteredTransactions.filter(
    (item) => item.type === "Expense",
  );

  const totalIncome = incomeTransactions.reduce(
    (total, item) => total + item.amount,
    0,
  );

  const totalExpenses = expenseTransactions.reduce(
    (total, item) => total + item.amount,
    0,
  );

  const netSavings = totalIncome - totalExpenses;

  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  const averageDailySpending =
    expenseTransactions.length > 0
      ? totalExpenses /
        Math.max(
          1,
          Math.ceil(
            (new Date(`${dateRange.end}T00:00:00`) -
              new Date(`${dateRange.start}T00:00:00`)) /
              (1000 * 60 * 60 * 24),
          ) + 1,
        )
      : 0;

  // Category breakdown
  const categoryTotals = useMemo(() => {
    const totals = {};

    expenseTransactions.forEach((item) => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
    });

    return Object.entries(totals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenseTransactions, totalExpenses]);

  // Account breakdown
  const accountTotals = useMemo(() => {
    const totals = {};

    expenseTransactions.forEach((item) => {
      totals[item.account] = (totals[item.account] || 0) + item.amount;
    });

    return Object.entries(totals)
      .map(([account, amount]) => ({
        account,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenseTransactions, totalExpenses]);

  // Essential and non-essential spending
  const essentialExpenses = expenseTransactions
    .filter((item) => item.essential)
    .reduce((total, item) => total + item.amount, 0);

  const nonEssentialExpenses = expenseTransactions
    .filter((item) => !item.essential)
    .reduce((total, item) => total + item.amount, 0);

  const essentialPercentage =
    totalExpenses > 0 ? (essentialExpenses / totalExpenses) * 100 : 0;

  const nonEssentialPercentage =
    totalExpenses > 0 ? (nonEssentialExpenses / totalExpenses) * 100 : 0;

  // Daily spending totals
  const dailyTotals = useMemo(() => {
    const totals = {};

    expenseTransactions.forEach((item) => {
      totals[item.date] = (totals[item.date] || 0) + item.amount;
    });

    return Object.entries(totals)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 7)
      .reverse();
  }, [expenseTransactions]);

  // Highest spending day
  const highestSpendingDay = dailyTotals.reduce(
    (highest, current) => (current.amount > highest.amount ? current : highest),
    { date: "", amount: 0 },
  );

  // Subcategory breakdown
  const subcategoryTotals = useMemo(() => {
    const totals = {};

    expenseTransactions.forEach((item) => {
      const key = `${item.category} - ${item.subcategory}`;
      totals[key] = (totals[key] || 0) + item.amount;
    });

    return Object.entries(totals)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [expenseTransactions]);

  // Export filtered records as CSV
  function exportCSV() {
    const headers = [
      "Date",
      "Title",
      "Type",
      "Category",
      "Subcategory",
      "Account",
      "Amount",
      "Essential",
    ];

    const rows = filteredTransactions.map((item) => [
      item.date,
      item.title,
      item.type,
      item.category,
      item.subcategory,
      item.account,
      item.amount,
      item.essential ? "Yes" : "No",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `labha-report-${dateRange.start}-to-${dateRange.end}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }

  const categories = [
    "All",
    ...new Set(
      transactions
        .filter((item) => item.type === "Expense")
        .map((item) => item.category),
    ),
  ];

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">
              Reports & Analytics
            </h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Understand your financial habits through detailed reports.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition active:scale-95"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </ScrollReveal>

      {/* Date filters */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays size={18} className="text-primary" />

            <h2 className="text-sm font-semibold text-on-surface">
              Report Period
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {[
              "This Month",
              "Last Month",
              "Last 7 Days",
              "Last 30 Days",
              "Custom",
            ].map((item) => (
              <button
                key={item}
                onClick={() => setPeriod(item)}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  period === item
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {period === "Custom" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-on-surface-variant mb-1.5">
                  Start Date
                </label>

                <input
                  type="date"
                  value={startDate}
                  max={endDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs text-on-surface-variant mb-1.5">
                  End Date
                </label>

                <input
                  type="date"
                  value={endDate}
                  min={startDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
                />
              </div>
            </div>
          )}

          <p className="text-xs text-on-surface-variant mt-3">
            Showing {formatDate(dateRange.start)} – {formatDate(dateRange.end)}
          </p>
        </section>
      </ScrollReveal>

      {/* Summary cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <ScrollReveal delay={100}>
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            description="Income received in this period"
            icon={TrendingUp}
            color="bg-green-100 text-green-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <SummaryCard
            title="Total Expenses"
            amount={totalExpenses}
            description="Money spent in this period"
            icon={TrendingDown}
            color="bg-orange-100 text-orange-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <SummaryCard
            title="Net Savings"
            amount={netSavings}
            description="Income minus expenses"
            icon={Wallet}
            color="bg-blue-100 text-blue-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <SummaryCard
            title="Average Daily Spending"
            amount={averageDailySpending}
            description="Average expense per calendar day"
            icon={BarChart3}
            color="bg-purple-100 text-purple-600"
          />
        </ScrollReveal>
      </section>

      {/* Savings rate and highest spending day */}
      <ScrollReveal delay={100}>
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-on-surface">
                  Savings Rate
                </h3>

                <p className="text-xs text-on-surface-variant mt-1">
                  Percentage of income remaining
                </p>
              </div>

              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
            </div>

            <p className="text-3xl font-semibold text-on-surface mt-5">
              {savingsRate.toFixed(1)}%
            </p>

            <ProgressBar
              percentage={Math.max(savingsRate, 0)}
              color="bg-green-500"
            />

            <p className="text-xs text-on-surface-variant mt-3">
              {savingsRate >= 0
                ? `${formatCurrency(netSavings)} remaining from your income.`
                : `Expenses exceed income by ${formatCurrency(Math.abs(netSavings))}.`}
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-on-surface">
                  Highest Spending Day
                </h3>

                <p className="text-xs text-on-surface-variant mt-1">
                  Your highest daily expense
                </p>
              </div>

              <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                <TrendingDown size={20} />
              </div>
            </div>

            <p className="text-3xl font-semibold text-on-surface mt-5">
              {formatCurrency(highestSpendingDay.amount)}
            </p>

            <p className="text-xs text-on-surface-variant mt-3">
              {highestSpendingDay.date
                ? formatDate(highestSpendingDay.date)
                : "No spending recorded in this period."}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Cash flow chart */}
      <ScrollReveal delay={100}>
        <CashFlowChart data={monthlyData} />
      </ScrollReveal>

      {/* Category and daily spending */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ScrollReveal delay={100}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 h-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-base font-semibold text-on-surface">
                  Category-wise Spending
                </h2>

                <p className="text-xs text-on-surface-variant mt-1">
                  Where your money is going
                </p>
              </div>

              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="px-3 py-2 rounded-lg border border-outline-variant bg-transparent text-xs text-on-surface outline-none focus:border-primary"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {categoryTotals.length > 0 ? (
              <div className="space-y-5">
                {categoryTotals.map((item, index) => {
                  const colors = [
                    "bg-primary",
                    "bg-orange-400",
                    "bg-green-500",
                    "bg-purple-500",
                    "bg-blue-400",
                    "bg-pink-400",
                  ];

                  return (
                    <CategoryRow
                      key={item.category}
                      category={item.category}
                      amount={item.amount}
                      percentage={item.percentage}
                      color={colors[index % colors.length]}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant text-center py-8">
                No category spending found.
              </p>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <DailySpendingChart data={dailyTotals} />
        </ScrollReveal>
      </section>

      {/* Account and expense type analysis */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ScrollReveal delay={100}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 h-full">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-on-surface">
                Payment Account Analysis
              </h2>

              <p className="text-xs text-on-surface-variant mt-1">
                Spending by payment account
              </p>
            </div>

            {accountTotals.length > 0 ? (
              <div className="space-y-5">
                {accountTotals.map((item) => (
                  <AccountRow
                    key={item.account}
                    account={item.account}
                    amount={item.amount}
                    percentage={item.percentage}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant text-center py-8">
                No account spending found.
              </p>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-on-surface">
                Essential vs Non-essential
              </h2>

              <p className="text-xs text-on-surface-variant mt-1">
                Understand the nature of your expenses
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div>
                    <p className="text-sm font-medium text-on-surface">
                      Essential Expenses
                    </p>

                    <p className="text-xs text-on-surface-variant mt-1">
                      Bills, groceries, transport, etc.
                    </p>
                  </div>

                  <p className="text-sm font-semibold text-on-surface">
                    {formatCurrency(essentialExpenses)}
                  </p>
                </div>

                <ProgressBar
                  percentage={essentialPercentage}
                  color="bg-primary"
                />

                <p className="text-xs text-on-surface-variant mt-2">
                  {essentialPercentage.toFixed(1)}% of total expenses
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div>
                    <p className="text-sm font-medium text-on-surface">
                      Non-essential Expenses
                    </p>

                    <p className="text-xs text-on-surface-variant mt-1">
                      Entertainment, shopping, dining out, etc.
                    </p>
                  </div>

                  <p className="text-sm font-semibold text-on-surface">
                    {formatCurrency(nonEssentialExpenses)}
                  </p>
                </div>

                <ProgressBar
                  percentage={nonEssentialPercentage}
                  color="bg-orange-400"
                />

                <p className="text-xs text-on-surface-variant mt-2">
                  {nonEssentialPercentage.toFixed(1)}% of total expenses
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Subcategory analysis */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-on-surface">
              Top Spending Subcategories
            </h2>

            <p className="text-xs text-on-surface-variant mt-1">
              Detailed breakdown of your expenses
            </p>
          </div>

          {subcategoryTotals.length > 0 ? (
            <div className="space-y-4">
              {subcategoryTotals.map((item, index) => {
                const percentage =
                  totalExpenses > 0 ? (item.amount / totalExpenses) * 100 : 0;

                return (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-md bg-surface-container text-xs text-on-surface-variant flex items-center justify-center">
                      {index + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-on-surface truncate">
                        {item.name}
                      </p>

                      <div className="mt-2">
                        <ProgressBar percentage={percentage} />
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-on-surface whitespace-nowrap">
                      {formatCurrency(item.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-on-surface-variant text-center py-8">
              No subcategory data available.
            </p>
          )}
        </section>
      </ScrollReveal>

      {/* Transaction report */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-semibold text-on-surface">
                Transactions in This Report
              </h2>

              <p className="text-xs text-on-surface-variant mt-1">
                {filteredTransactions.length} transactions included
              </p>
            </div>

            <FileText size={20} className="text-primary" />
          </div>

          {filteredTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead>
                  <tr className="border-b border-outline-variant text-xs text-on-surface-variant">
                    <th className="py-3 pr-4 font-medium">Transaction</th>
                    <th className="py-3 pr-4 font-medium">Category</th>
                    <th className="py-3 pr-4 font-medium">Date</th>
                    <th className="py-3 pr-4 font-medium">Account</th>
                    <th className="py-3 text-right font-medium">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-outline-variant last:border-0 hover:bg-surface-container/50 transition"
                    >
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2">
                          {item.type === "Income" ? (
                            <ArrowDownRight
                              size={16}
                              className="text-green-600"
                            />
                          ) : (
                            <ArrowUpRight
                              size={16}
                              className="text-orange-500"
                            />
                          )}

                          <span className="text-sm font-medium text-on-surface">
                            {item.title}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 pr-4 text-sm text-on-surface-variant">
                        {item.category}
                      </td>

                      <td className="py-4 pr-4 text-sm text-on-surface-variant">
                        {formatDate(item.date)}
                      </td>

                      <td className="py-4 pr-4 text-sm text-on-surface-variant">
                        {item.account}
                      </td>

                      <td
                        className={`py-4 text-right text-sm font-semibold whitespace-nowrap ${
                          item.type === "Income"
                            ? "text-green-600"
                            : "text-on-surface"
                        }`}
                      >
                        {item.type === "Income" ? "+" : "-"}
                        {formatCurrency(item.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-on-surface-variant text-center py-8">
              No transactions found for this report period.
            </p>
          )}
        </section>
      </ScrollReveal>
    </div>
  );
}
