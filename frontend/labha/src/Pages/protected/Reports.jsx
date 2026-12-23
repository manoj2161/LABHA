import { useEffect, useMemo, useState } from "react";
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
  CreditCard,
} from "lucide-react";

import api from "../../api/axios";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "-";

  const [year, month, day] = date.slice(0, 10).split("-");

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getMonthStart = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}-01`;
};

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
        style={{ width: `${Math.min(Math.max(percentage, 0), 100)}%` }}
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

// Monthly income and expense chart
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
            Monthly income and spending overview. Transfers are excluded.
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

      {data.some((item) => item.income > 0 || item.expense > 0) ? (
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
                  style={{
                    height: `${(item.income / maxValue) * 100}%`,
                  }}
                />

                <div
                  title={`Expenses: ${formatCurrency(item.expense)}`}
                  className="w-full max-w-6 rounded-t-md bg-orange-400 transition-all duration-500 hover:opacity-75"
                  style={{
                    height: `${(item.expense / maxValue) * 100}%`,
                  }}
                />
              </div>

              <span className="text-xs text-on-surface-variant mt-3">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-on-surface-variant text-center py-12">
          No monthly data available for this year.
        </p>
      )}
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
                {formatDate(item.date)}
              </span>

              <div className="flex-1">
                <ProgressBar percentage={(item.amount / maxValue) * 100} />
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

      <ProgressBar percentage={percentage} />
    </div>
  );
}

// Main Reports page
export default function Reports() {
  const [period, setPeriod] = useState("This Month");
  const [startDate, setStartDate] = useState(getMonthStart);
  const [endDate, setEndDate] = useState(getToday);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [transactions, setTransactions] = useState([]);
  const [monthlyReport, setMonthlyReport] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Calculate selected date range
  const dateRange = useMemo(() => {
    const today = new Date();

    if (period === "This Month") {
      return {
        start: getMonthStart(),
        end: getToday(),
      };
    }

    if (period === "Last Month") {
      const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

      const format = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
      };

      return {
        start: format(lastMonth),
        end: format(lastMonthEnd),
      };
    }

    if (period === "Last 7 Days" || period === "Last 30 Days") {
      const days = period === "Last 7 Days" ? 6 : 29;
      const start = new Date(today);

      start.setDate(today.getDate() - days);

      const year = start.getFullYear();
      const month = String(start.getMonth() + 1).padStart(2, "0");
      const day = String(start.getDate()).padStart(2, "0");

      return {
        start: `${year}-${month}-${day}`,
        end: getToday(),
      };
    }

    return {
      start: startDate,
      end: endDate,
    };
  }, [period, startDate, endDate]);

  // Fetch report data
  async function fetchReports() {
    try {
      setLoading(true);
      setError("");

      const year = Number(dateRange.end.slice(0, 4));

      const [transactionsResponse, monthlyResponse] = await Promise.all([
        api.get("/transactions"),
        api.get("/reports/monthly", {
          params: { year },
        }),
      ]);

      setTransactions(transactionsResponse.data.transactions || []);
      setMonthlyReport(monthlyResponse.data.report || []);
    } catch (err) {
      console.error("Reports fetch error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load reports. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReports();
  }, [dateRange.start, dateRange.end]);

  // Apply date filter and include only income and expenses.
  // Transfers are excluded because they move money between accounts.
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const transactionDate = transaction.date?.slice(0, 10);

      const matchesDate =
        transactionDate >= dateRange.start && transactionDate <= dateRange.end;

      const matchesType = ["income", "expense"].includes(transaction.type);

      const categoryName = transaction.category?.name || "";

      const matchesCategory =
        categoryFilter === "All" || categoryName === categoryFilter;

      return matchesDate && matchesType && matchesCategory;
    });
  }, [transactions, dateRange, categoryFilter]);

  const incomeTransactions = filteredTransactions.filter(
    (item) => item.type === "income",
  );

  const expenseTransactions = filteredTransactions.filter(
    (item) => item.type === "expense",
  );

  // Use the same transaction dataset for all summary calculations.
  const totalIncome = incomeTransactions.reduce(
    (total, item) => total + Number(item.amount || 0),
    0,
  );

  const totalExpenses = expenseTransactions.reduce(
    (total, item) => total + Number(item.amount || 0),
    0,
  );

  const netSavings = totalIncome - totalExpenses;

  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  const daysInPeriod = Math.max(
    1,
    Math.ceil(
      (new Date(`${dateRange.end}T00:00:00`) -
        new Date(`${dateRange.start}T00:00:00`)) /
        (1000 * 60 * 60 * 24),
    ) + 1,
  );

  const averageDailySpending = totalExpenses / daysInPeriod;

  // Category breakdown
  const categoryTotals = useMemo(() => {
    const totals = {};

    expenseTransactions.forEach((item) => {
      const name = item.category?.name || "Uncategorized";

      totals[name] = (totals[name] || 0) + Number(item.amount || 0);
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
      const accountName = item.account?.name || "Unknown account";

      const accountType =
        item.account?.type === "creditCard" ? " (Credit Card)" : "";

      const displayName = `${accountName}${accountType}`;

      totals[displayName] =
        (totals[displayName] || 0) + Number(item.amount || 0);
    });

    return Object.entries(totals)
      .map(([account, amount]) => ({
        account,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenseTransactions, totalExpenses]);

  // Daily spending totals
  const dailyTotals = useMemo(() => {
    const totals = {};

    expenseTransactions.forEach((item) => {
      const date = item.date?.slice(0, 10);

      if (date) {
        totals[date] = (totals[date] || 0) + Number(item.amount || 0);
      }
    });

    return Object.entries(totals)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-7);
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
      const category = item.category?.name || "Uncategorized";
      const subcategory = item.subcategory?.name || "Other";
      const key = `${category} - ${subcategory}`;

      totals[key] = (totals[key] || 0) + Number(item.amount || 0);
    });

    return Object.entries(totals)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [expenseTransactions]);

  // Monthly chart data
  const monthlyData = useMemo(() => {
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    return monthNames.map((month, index) => {
      const income = monthlyReport.find(
        (item) => item._id.month === index + 1 && item._id.type === "income",
      );

      const expense = monthlyReport.find(
        (item) => item._id.month === index + 1 && item._id.type === "expense",
      );

      return {
        month,
        income: Number(income?.total || 0),
        expense: Number(expense?.total || 0),
      };
    });
  }, [monthlyReport]);

  // Available expense categories
  const categories = useMemo(() => {
    const names = [
      ...new Set(
        transactions
          .filter((item) => item.type === "expense")
          .map((item) => item.category?.name)
          .filter(Boolean),
      ),
    ];

    return ["All", ...names.sort()];
  }, [transactions]);

  // Export filtered records as CSV
  function exportCSV() {
    const headers = [
      "Date",
      "Description",
      "Type",
      "Category",
      "Subcategory",
      "Source Account",
      "Destination Account",
      "Account Type",
      "Amount",
    ];

    const rows = filteredTransactions.map((item) => [
      item.date?.slice(0, 10) || "",
      item.description || "",
      item.type,
      item.category?.name || "",
      item.subcategory?.name || "",
      item.account?.name || "",
      item.toAccount?.name || "",
      item.account?.type || "",
      item.amount,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `labha-report-${dateRange.start}-to-${dateRange.end}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  const colors = [
    "bg-primary",
    "bg-orange-400",
    "bg-green-500",
    "bg-purple-500",
    "bg-blue-400",
    "bg-pink-400",
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-sm text-on-surface-variant">Loading reports...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center">
        <p className="text-sm text-red-500 mb-4">{error}</p>

        <button
          onClick={fetchReports}
          className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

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
            disabled={filteredTransactions.length === 0}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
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
            description="Includes credit card purchases, excludes repayments"
            icon={TrendingDown}
            color="bg-orange-100 text-orange-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <SummaryCard
            title="Net Savings"
            amount={netSavings}
            description="Income minus recorded expenses"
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
                {categoryTotals.map((item, index) => (
                  <CategoryRow
                    key={item.category}
                    category={item.category}
                    amount={item.amount}
                    percentage={item.percentage}
                    color={colors[index % colors.length]}
                  />
                ))}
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

      {/* Account and subcategory analysis */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ScrollReveal delay={100}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 h-full">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-on-surface">
                Payment Account Analysis
              </h2>

              <p className="text-xs text-on-surface-variant mt-1">
                Spending by payment account, including credit cards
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
          </div>
        </ScrollReveal>
      </section>

      {/* Transaction report */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-semibold text-on-surface">
                Transactions in This Report
              </h2>

              <p className="text-xs text-on-surface-variant mt-1">
                {filteredTransactions.length} income and expense transactions
              </p>
            </div>

            <FileText size={20} className="text-primary" />
          </div>

          {filteredTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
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
                  {filteredTransactions.map((item) => {
                    const isIncome = item.type === "income";
                    const isCreditCard = item.account?.type === "creditCard";

                    return (
                      <tr
                        key={item._id}
                        className="border-b border-outline-variant last:border-0 hover:bg-surface-container/50 transition"
                      >
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-2">
                            {isIncome ? (
                              <ArrowDownRight
                                size={16}
                                className="text-green-600"
                              />
                            ) : isCreditCard ? (
                              <CreditCard
                                size={16}
                                className="text-purple-600"
                              />
                            ) : (
                              <ArrowUpRight
                                size={16}
                                className="text-orange-500"
                              />
                            )}

                            <span className="text-sm font-medium text-on-surface">
                              {item.description || "No description"}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 pr-4 text-sm text-on-surface-variant">
                          {item.category?.name || "-"}
                        </td>

                        <td className="py-4 pr-4 text-sm text-on-surface-variant">
                          {formatDate(item.date)}
                        </td>

                        <td className="py-4 pr-4 text-sm text-on-surface-variant">
                          <div className="flex items-center gap-2">
                            {item.account?.name || "-"}

                            {isCreditCard && (
                              <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-medium text-purple-700">
                                Card
                              </span>
                            )}
                          </div>
                        </td>

                        <td
                          className={`py-4 text-right text-sm font-semibold whitespace-nowrap ${
                            isIncome ? "text-green-600" : "text-on-surface"
                          }`}
                        >
                          {isIncome ? "+" : "-"}
                          {formatCurrency(item.amount)}
                        </td>
                      </tr>
                    );
                  })}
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
