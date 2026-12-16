import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  Car,
  CreditCard,
  PiggyBank,
  Plus,
  ShoppingBag,
  Utensils,
  Wallet,
  Zap,
} from "lucide-react";

import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Demo dashboard data
const summary = [
  {
    title: "Total Income",
    amount: "₹45,000",
    change: "+12.5%",
    description: "Compared to last month",
    icon: ArrowDownRight,
    positive: true,
  },
  {
    title: "Total Expenses",
    amount: "₹18,450",
    change: "+8.2%",
    description: "Compared to last month",
    icon: ArrowUpRight,
    positive: false,
  },
  {
    title: "Total Savings",
    amount: "₹26,550",
    change: "+15.3%",
    description: "Compared to last month",
    icon: PiggyBank,
    positive: true,
  },
  {
    title: "Available Balance",
    amount: "₹32,450",
    change: "Across all accounts",
    description: "Bank, cash and wallets",
    icon: Wallet,
    positive: true,
  },
];

const accounts = [
  {
    name: "HDFC Bank",
    type: "Savings Account",
    balance: "₹18,500",
    icon: LandmarkIcon,
  },
  {
    name: "Physical Cash",
    type: "Cash in hand",
    balance: "₹4,200",
    icon: Banknote,
  },
  {
    name: "Digital Wallet",
    type: "UPI / Wallet",
    balance: "₹9,750",
    icon: Wallet,
  },
];

const transactions = [
  {
    title: "Grocery Shopping",
    category: "Food & Groceries",
    date: "Today, 10:30 AM",
    amount: "-₹1,250",
    icon: ShoppingBag,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Monthly Salary",
    category: "Income",
    date: "Today, 09:00 AM",
    amount: "+₹35,000",
    icon: Banknote,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Electricity Bill",
    category: "Utilities",
    date: "Yesterday",
    amount: "-₹1,800",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Restaurant",
    category: "Food & Dining",
    date: "Yesterday",
    amount: "-₹650",
    icon: Utensils,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Cab Booking",
    category: "Transportation",
    date: "14 Dec 2026",
    amount: "-₹350",
    icon: Car,
    color: "bg-blue-100 text-blue-600",
  },
];

const budgets = [
  {
    name: "Food & Dining",
    spent: 6500,
    limit: 10000,
    color: "bg-blue-500",
  },
  {
    name: "Transportation",
    spent: 2800,
    limit: 5000,
    color: "bg-purple-500",
  },
  {
    name: "Shopping",
    spent: 4200,
    limit: 6000,
    color: "bg-orange-500",
  },
  {
    name: "Entertainment",
    spent: 1500,
    limit: 4000,
    color: "bg-pink-500",
  },
];

const weeklySpending = [
  { day: "Mon", income: 40, expense: 25 },
  { day: "Tue", income: 65, expense: 35 },
  { day: "Wed", income: 50, expense: 45 },
  { day: "Thu", income: 80, expense: 30 },
  { day: "Fri", income: 60, expense: 50 },
  { day: "Sat", income: 90, expense: 40 },
  { day: "Sun", income: 70, expense: 25 },
];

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

        <div className="w-10 h-10 rounded-lg bg-primary-container text-primary flex items-center justify-center">
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-on-surface mt-4">
        {item.amount}
      </h3>

      <div className="flex items-center gap-2 mt-2">
        <span
          className={`text-xs font-medium ${
            item.positive ? "text-green-600" : "text-red-500"
          }`}
        >
          {item.change}
        </span>

        <span className="text-xs text-on-surface-variant">
          {item.description}
        </span>
      </div>
    </div>
  );
}

// Balance account card
function AccountCard({ account }) {
  const Icon = account.icon;

  return (
    <div className="flex items-center justify-between gap-3 py-4 border-b border-outline-variant last:border-0 hover:bg-surface-container-low transition-colors duration-200 px-2 rounded-lg">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary-container text-primary flex items-center justify-center">
          <Icon size={20} />
        </div>

        <div>
          <p className="text-sm font-medium text-on-surface">{account.name}</p>

          <p className="text-xs text-on-surface-variant mt-1">{account.type}</p>
        </div>
      </div>

      <p className="text-sm font-semibold text-on-surface">{account.balance}</p>
    </div>
  );
}

// Recent transaction row
function TransactionRow({ transaction }) {
  const Icon = transaction.icon;

  return (
    <div className="flex items-center justify-between gap-3 py-4 border-b border-outline-variant last:border-0 hover:bg-surface-container-low transition-colors duration-200 px-2 rounded-lg">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${transaction.color}`}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-on-surface truncate">
            {transaction.title}
          </p>

          <p className="text-xs text-on-surface-variant mt-1">
            {transaction.category} · {transaction.date}
          </p>
        </div>
      </div>

      <p
        className={`text-sm font-semibold whitespace-nowrap ${
          transaction.amount.startsWith("+")
            ? "text-green-600"
            : "text-on-surface"
        }`}
      >
        {transaction.amount}
      </p>
    </div>
  );
}

// Weekly cash flow chart
function CashFlowChart() {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
      <SectionHeading
        title="Cash Flow"
        subtitle="Your income and expenses this week"
        action={
          <button className="text-sm text-primary font-medium hover:underline">
            This week
          </button>
        }
      />

      <div className="flex items-end justify-between gap-3 h-48 mt-6">
        {weeklySpending.map((item, index) => (
          <div
            key={item.day}
            className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
          >
            <div className="flex items-end justify-center gap-1 h-full w-full">
              <div
                className="w-3 sm:w-5 rounded-t-md bg-primary"
                style={{ height: `${item.income}%` }}
              />

              <div
                className="w-3 sm:w-5 rounded-t-md bg-blue-200"
                style={{ height: `${item.expense}%` }}
              />
            </div>

            <span className="text-xs text-on-surface-variant">{item.day}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-5 mt-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="text-xs text-on-surface-variant">Income</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-200" />
          <span className="text-xs text-on-surface-variant">Expenses</span>
        </div>
      </div>
    </div>
  );
}

// Budget overview
function BudgetOverview() {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
      <SectionHeading
        title="Budget Overview"
        subtitle="Your monthly spending limits"
        action={
          <button className="text-sm text-primary font-medium hover:underline">
            View all
          </button>
        }
      />

      <div className="space-y-5">
        {budgets.map((budget, index) => {
          const percentage = (budget.spent / budget.limit) * 100;

          return (
            <div key={budget.name}>
              <div className="flex justify-between gap-3 mb-2">
                <p className="text-sm font-medium text-on-surface">
                  {budget.name}
                </p>

                <p className="text-xs text-on-surface-variant">
                  ₹{budget.spent.toLocaleString("en-IN")} / ₹
                  {budget.limit.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div
                  className={`h-full rounded-full ${budget.color}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>

              <p className="text-xs text-on-surface-variant mt-1.5">
                {Math.round(percentage)}% used
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Account icon
function LandmarkIcon({ size = 20 }) {
  return <CreditCard size={size} />;
}

// Main dashboard
export default function Dashboard() {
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

          <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-all duration-200 active:scale-95">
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

      {/* Balance and chart */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <ScrollReveal delay={100}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-sm transition-shadow duration-300">
            <SectionHeading
              title="Account Balances"
              subtitle="Your available money"
            />

            <div>
              {accounts.map((account, index) => (
                <ScrollReveal key={account.name} delay={index * 100}>
                  <AccountCard account={account} />
                </ScrollReveal>
              ))}
            </div>

            <button className="w-full mt-4 py-2.5 border border-outline-variant rounded-lg text-sm text-primary font-medium hover:bg-surface-container transition-colors duration-200">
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
                  <button className="text-sm text-primary font-medium hover:underline">
                    View all
                  </button>
                }
              />

              <div>
                {transactions.map((transaction, index) => (
                  <ScrollReveal key={transaction.title} delay={index * 80}>
                    <TransactionRow transaction={transaction} />
                  </ScrollReveal>
                ))}
              </div>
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
