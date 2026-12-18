import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  CreditCard,
  PiggyBank,
  Plus,
  Wallet,
} from "lucide-react";

import api from "../../api/axios";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

const formatMoney = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount || 0);
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Reusable section heading
function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-5">
      <div>
        <h2 className="text-lg font-semibold text-on-surface">{title}</h2>

        {subtitle && (
          <p className="text-sm text-on-surface-variant mt-1">{subtitle}</p>
        )}
      </div>

      {action}
    </div>
  );
}

// Summary card
function SummaryCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">{item.title}</p>

        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.iconColor}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-on-surface mt-4">
        {formatMoney(item.amount)}
      </h3>

      <p className="text-xs text-on-surface-variant mt-2">{item.description}</p>
    </div>
  );
}

// Account balance card
function AccountCard({ account }) {
  const Icon =
    account.type === "cash"
      ? Banknote
      : account.type === "bank"
        ? CreditCard
        : Wallet;

  const iconColor =
    account.type === "cash"
      ? "bg-emerald-100 text-emerald-600"
      : account.type === "bank"
        ? "bg-blue-100 text-blue-600"
        : "bg-violet-100 text-violet-600";

  return (
    <div className="flex items-center justify-between gap-3 py-4 border-b border-outline-variant last:border-0 hover:bg-surface-container-low transition-colors duration-200 px-2 rounded-lg">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconColor}`}
        >
          <Icon size={20} />
        </div>

        <div>
          <p className="text-sm font-medium text-on-surface">{account.name}</p>

          <p className="text-xs text-on-surface-variant mt-1 capitalize">
            {account.type}
          </p>
        </div>
      </div>

      <p className="text-sm font-semibold text-on-surface">
        {formatMoney(account.currentBalance)}
      </p>
    </div>
  );
}

// Recent transaction row
function TransactionRow({ transaction }) {
  const isIncome = transaction.type === "income";
  const isTransfer = transaction.type === "transfer";

  const Icon = isIncome ? ArrowDownRight : ArrowUpRight;

  const title =
    transaction.description ||
    transaction.category?.name ||
    (isTransfer ? "Account Transfer" : "Transaction");

  const category = isTransfer
    ? "Transfer"
    : transaction.subcategory?.name ||
      transaction.category?.name ||
      transaction.type;

  const iconColor = isIncome
    ? "bg-emerald-100 text-emerald-600"
    : isTransfer
      ? "bg-blue-100 text-blue-600"
      : "bg-red-100 text-red-600";

  return (
    <div className="flex items-center justify-between gap-3 py-4 border-b border-outline-variant last:border-0 hover:bg-surface-container-low transition-colors duration-200 px-2 rounded-lg">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconColor}`}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-on-surface truncate">
            {title}
          </p>

          <p className="text-xs text-on-surface-variant mt-1">
            {category} · {formatDate(transaction.date)}
          </p>
        </div>
      </div>

      <p
        className={`text-sm font-semibold whitespace-nowrap ${
          isIncome ? "text-green-600" : "text-on-surface"
        }`}
      >
        {isIncome ? "+" : isTransfer ? "" : "-"}
        {formatMoney(transaction.amount)}
      </p>
    </div>
  );
}

// Cash flow placeholder until the backend provides chart data
function CashFlowChart() {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
      <SectionHeading
        title="Cash Flow"
        subtitle="Your income and expenses over time"
      />

      <div className="h-48 flex items-center justify-center text-sm text-on-surface-variant text-center">
        Cash flow chart will appear when period-based data is available.
      </div>
    </div>
  );
}

// Budget overview placeholder until budget data is connected
function BudgetOverview() {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
      <SectionHeading title="Budget Overview" subtitle="Your spending limits" />

      <div className="py-10 text-center">
        <p className="text-sm text-on-surface-variant">
          No budget data available yet.
        </p>
      </div>
    </div>
  );
}

// Main dashboard
export default function Dashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [dashboardResponse, accountsResponse] = await Promise.all([
          api.get("/dashboard"),
          api.get("/accounts"),
        ]);

        setDashboard(dashboardResponse.data.dashboard);
        setAccounts(accountsResponse.data.accounts);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load dashboard. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-on-surface-variant">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 text-center">
        <p className="text-sm text-error">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 text-sm text-primary font-medium hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  const summary = [
    {
      title: "Total Income",
      amount: dashboard.totalIncome,
      description: "All recorded income",
      icon: ArrowDownRight,
      iconColor: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Total Expenses",
      amount: dashboard.totalExpenses,
      description: "All recorded expenses",
      icon: ArrowUpRight,
      iconColor: "bg-red-100 text-red-600",
    },
    {
      title: "Net Savings",
      amount: dashboard.netSavings,
      description: "Income minus expenses",
      icon: PiggyBank,
      iconColor: "bg-violet-100 text-violet-600",
    },
    {
      title: "Available Balance",
      amount: dashboard.totalBalance,
      description: `Across ${dashboard.accountCount} active accounts`,
      icon: Wallet,
      iconColor: "bg-blue-100 text-blue-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">
              Dashboard
            </h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Here's an overview of your financial activity.
            </p>
          </div>

          <button
            onClick={() => navigate("/transactions")}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-all duration-200 active:scale-95"
          >
            <Plus size={17} />
            Add Transaction
          </button>
        </div>
      </ScrollReveal>

      {/* Financial summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summary.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 100}>
            <SummaryCard item={item} />
          </ScrollReveal>
        ))}
      </section>

      {/* Account balances and cash flow */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <ScrollReveal delay={100}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
            <SectionHeading
              title="Account Balances"
              subtitle="Your available money"
            />

            {accounts.length > 0 ? (
              <div>
                {accounts.map((account, index) => (
                  <ScrollReveal key={account._id} delay={index * 100}>
                    <AccountCard account={account} />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-on-surface-variant">
                No accounts added yet.
              </p>
            )}

            <button
              onClick={() => navigate("/accounts")}
              className="w-full mt-4 py-2.5 border border-outline-variant rounded-lg text-sm text-primary font-medium hover:bg-surface-container transition-colors duration-200"
            >
              Manage Accounts
            </button>
          </div>
        </ScrollReveal>

        <div className="xl:col-span-2">
          <ScrollReveal delay={200}>
            <CashFlowChart />
          </ScrollReveal>
        </div>
      </section>

      {/* Transactions and budgets */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <ScrollReveal delay={100}>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
              <SectionHeading
                title="Recent Transactions"
                subtitle="Your latest financial activity"
                action={
                  <button
                    onClick={() => navigate("/transactions")}
                    className="text-sm text-primary font-medium hover:underline"
                  >
                    View all
                  </button>
                }
              />

              {dashboard.recentTransactions.length > 0 ? (
                <div>
                  {dashboard.recentTransactions.map((transaction, index) => (
                    <ScrollReveal key={transaction._id} delay={index * 80}>
                      <TransactionRow transaction={transaction} />
                    </ScrollReveal>
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-on-surface-variant">
                  No transactions recorded yet.
                </p>
              )}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={200}>
          <BudgetOverview />
        </ScrollReveal>
      </section>
    </div>
  );
}
