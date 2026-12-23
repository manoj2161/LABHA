import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  ReceiptText,
  TrendingUp,
  PieChart,
  Wallet,
  ChartNoAxesCombined,
  Handshake,
  ShieldCheck,
  CircleCheck,
  Check,
  CircleDollarSign,
  ArrowDownLeft,
  ArrowUpRight,
  ChartColumnIncreasing,
  Menu,
  X,
} from "lucide-react";

import Logo from "../../components/common/Logo";
import SEO from "../../components/common/SEO";

const features = [
  {
    Icon: ReceiptText,
    title: "Expense Tracking",
    description:
      "Record daily spending, organize expenses by category, and understand exactly where your money goes.",
  },
  {
    Icon: TrendingUp,
    title: "Income Management",
    description:
      "Keep your salary, freelance earnings, and other income sources organized in one place.",
  },
  {
    Icon: PieChart,
    title: "Budget Planning",
    description:
      "Set spending limits for different categories and monitor your progress throughout the month.",
  },
  {
    Icon: Wallet,
    title: "Multiple Accounts",
    description:
      "Manage bank accounts, cash, wallets, and UPI balances from a single financial workspace.",
  },
  {
    Icon: ChartNoAxesCombined,
    title: "Reports & Insights",
    description:
      "Explore spending patterns, compare income and expenses, and understand your financial habits.",
  },
  {
    Icon: Handshake,
    title: "Lending & Borrowing",
    description:
      "Track money you lend and borrow, record repayments, and keep personal settlements organized.",
  },
];

const steps = [
  {
    number: "01",
    title: "Add Your Accounts",
    description:
      "Start by adding your bank accounts, cash balance, and other financial sources.",
  },
  {
    number: "02",
    title: "Track Your Transactions",
    description:
      "Record your income, expenses, transfers, and repayments as they happen.",
  },
  {
    number: "03",
    title: "Understand Your Finances",
    description:
      "Review your budgets, balances, and reports to make informed financial decisions.",
  },
];

const benefits = [
  "Organize all your financial records",
  "Understand your spending habits",
  "Monitor your budgets and balances",
  "Keep track of money lent and borrowed",
];

const demoBars = [42, 65, 52, 80, 58, 92, 72, 60, 86, 68, 96, 74];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showGoToTop, setShowGoToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowGoToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-surface text-on-surface">
      <SEO
        title="LABHA – Personal Expense Tracker & Budget Planner"
        description="Track daily expenses, manage monthly budgets, organize income and accounts, and understand your spending with LABHA, a personal finance and expense tracker."
        canonical="https://labha-money.vercel.app/"
      />

      {/* Fixed Header */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-outline-variant/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[72px] max-w-[1180px] items-center justify-between gap-4 px-5">
          {/* Logo */}
          <div className="shrink-0" onClick={closeMenu}>
            <Logo className="h-9" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-on-surface-variant md:flex">
            <a href="#features" className="transition hover:text-primary">
              Features
            </a>

            <a href="#how-it-works" className="transition hover:text-primary">
              How It Works
            </a>

            <a href="#benefits" className="transition hover:text-primary">
              Benefits
            </a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-on-surface transition hover:bg-surface-container"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="btn-primary rounded-lg px-4 py-2.5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Get Started
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface transition hover:bg-surface-container md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-outline-variant/70 bg-white px-5 py-5 shadow-lg md:hidden">
            <nav className="flex flex-col gap-1">
              <a
                href="#features"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-on-surface-variant transition hover:bg-surface-container hover:text-primary"
              >
                Features
              </a>

              <a
                href="#how-it-works"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-on-surface-variant transition hover:bg-surface-container hover:text-primary"
              >
                How It Works
              </a>

              <a
                href="#benefits"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-on-surface-variant transition hover:bg-surface-container hover:text-primary"
              >
                Benefits
              </a>
            </nav>

            <div className="mt-4 flex flex-col gap-3 border-t border-outline-variant/70 pt-4">
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex items-center justify-center rounded-lg border border-outline-variant px-4 py-3 text-sm font-semibold text-on-surface transition hover:bg-surface-container"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="btn-primary flex items-center justify-center rounded-lg px-4 py-3 text-sm shadow-sm transition hover:shadow-md"
              >
                Get Started
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-[72px]">
        {/* Hero Section */}
        <section className="relative isolate">
          <div className="pointer-events-none absolute -right-40 -top-20 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />

          <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-16 sm:py-20 md:grid-cols-2 md:gap-10 md:py-28">
            <div className="fade-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-container/70 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-primary">
                <ChartNoAxesCombined size={14} />
                PERSONAL FINANCE, MADE CLEAR
              </span>

              <h1 className="display-font mt-7 max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[64px]">
                Your Personal Finance & Expense Tracker{" "}
                <span className="relative text-primary">
                  LABHA.
                  <span className="absolute -bottom-1 left-0 h-1 w-3/4 rounded-full bg-primary/15" />
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-7 text-on-surface-variant sm:text-base sm:leading-8">
                Track daily expenses, manage monthly budgets, organize income
                and bank accounts, and review your spending in one simple
                personal finance dashboard.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="btn-primary rounded-lg px-5 py-3.5 text-sm shadow-md shadow-primary/10 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Get Started — It&apos;s Free
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="#features"
                  className="btn-secondary rounded-lg px-5 py-3.5 text-sm transition hover:-translate-y-0.5"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-on-surface-variant">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={15} className="text-primary" />
                  Personal finance workspace
                </span>

                <span className="flex items-center gap-2">
                  <CircleCheck size={15} className="text-success" />
                  Simple money tracking
                </span>
              </div>
            </div>
            {/* Dashboard Preview */}
            <div className="fade-in mx-auto w-full max-w-[490px] md:ml-auto">
              <div className="surface rounded-xl p-4 shadow-xl shadow-slate-900/5 sm:p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-container text-primary">
                      <Wallet size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        Financial Overview
                      </p>

                      <p className="mt-0.5 text-xs text-on-surface-variant">
                        Your money at a glance
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-medium text-on-surface-variant">
                    Illustrative Preview
                  </span>
                </div>

                <div className="rounded-lg bg-primary p-4 text-white">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-white/75">Total Balance</p>

                    <CircleDollarSign size={19} className="text-white/80" />
                  </div>

                  <p className="display-font tabular mt-2 text-3xl font-semibold">
                    ₹2,45,680
                  </p>

                  <p className="mt-2 text-[11px] text-white/65">
                    Sample financial data
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-outline-variant bg-white p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-success-container text-success">
                        <ArrowDownLeft size={16} />
                      </div>

                      <span className="text-xs text-on-surface-variant">
                        Income
                      </span>
                    </div>

                    <p className="tabular mt-3 text-lg font-semibold">
                      ₹1,12,500
                    </p>

                    <p className="mt-1 text-[10px] text-success">
                      Money received
                    </p>
                  </div>

                  <div className="rounded-lg border border-outline-variant bg-white p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-red-50 text-error">
                        <ArrowUpRight size={16} />
                      </div>

                      <span className="text-xs text-on-surface-variant">
                        Expenses
                      </span>
                    </div>

                    <p className="tabular mt-3 text-lg font-semibold">
                      ₹48,320
                    </p>

                    <p className="mt-1 text-[10px] text-on-surface-variant">
                      Money spent
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-lg border border-outline-variant bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ChartColumnIncreasing
                        size={17}
                        className="text-primary"
                      />

                      <p className="text-xs font-semibold">Spending Activity</p>
                    </div>

                    <span className="text-[10px] text-on-surface-variant">
                      Monthly
                    </span>
                  </div>

                  <div className="mt-4 flex h-20 items-end gap-2">
                    {demoBars.map((height, index) => (
                      <div
                        key={index}
                        className="flex h-full flex-1 items-end gap-0.5"
                      >
                        <div
                          className="w-1/2 rounded-t-sm bg-primary transition-all duration-300 hover:opacity-70"
                          style={{ height: `${height}%` }}
                        />

                        <div
                          className="w-1/2 rounded-t-sm bg-primary/20"
                          style={{ height: `${height * 0.55}%` }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex justify-between text-[10px] text-on-surface-variant">
                    <span>Start</span>
                    <span>Monthly spending</span>
                    <span>End</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="scroll-mt-32 border-y border-outline-variant/70 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-5">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center rounded-full bg-primary-container/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                Everything in one place
              </span>

              <h2 className="display-font mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                Track Expenses, Plan Budgets, and Manage Your Money
              </h2>

              <p className="mt-5 text-sm leading-7 text-on-surface-variant sm:text-base sm:leading-8">
                From daily transactions to long-term financial insights, LABHA
                brings your money management into one organized space.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ Icon, title, description }) => (
                <article
                  key={title}
                  className="group rounded-xl border border-outline-variant/70 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-900/[0.04] sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-base font-semibold tracking-tight">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                    {description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-primary">
                    Designed for clarity
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="scroll-mt-32 bg-surface py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-5">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-primary-container/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                A simple process
              </span>

              <h2 className="display-font mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                Managing Money Doesn&apos;t Have to Be Complicated
              </h2>

              <p className="mt-5 text-sm leading-7 text-on-surface-variant sm:text-base sm:leading-8">
                Build a clearer picture of your finances with a few simple
                steps.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="group rounded-xl border border-outline-variant/70 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/[0.04] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="display-font text-4xl font-semibold text-primary/90">
                      {step.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                      <Check size={18} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-base font-semibold tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                    {step.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-primary/20 transition-all duration-300 group-hover:w-16 group-hover:bg-primary" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits and Privacy */}
        <section
          id="benefits"
          className="scroll-mt-32 bg-[#111318] py-20 text-white sm:py-24"
        >
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 md:grid-cols-2 md:gap-16">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#A9B9E7]">
                <ShieldCheck size={25} />
              </div>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#A9B9E7]">
                Built around your financial clarity
              </p>

              <h2 className="display-font mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                Your Financial Data Deserves Care and Privacy
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                LABHA is designed as your personal finance workspace. Keep your
                records organized, understand your money, and stay focused on
                your financial goals.
              </p>

              <Link
                to="/register"
                className="btn-primary mt-9 rounded-lg px-5 py-3.5 text-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Start Taking Control
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-sm font-semibold">
                A clearer financial picture
              </p>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Keep track of the things that matter to your money.
              </p>

              <div className="mt-8 space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A9B9E7]/15 text-[#A9B9E7]">
                      <Check size={13} />
                    </div>

                    <p className="text-sm leading-6 text-white/85">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-primary-container px-5 py-16 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-primary">
              <Wallet size={14} />A better way to manage money
            </span>

            <h2 className="display-font mt-5 text-3xl font-semibold leading-tight text-on-primary-container sm:text-4xl">
              Start Building a Better Relationship With Your Money
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-on-surface-variant sm:text-base sm:leading-8">
              Organize your finances, track your habits, and make every
              financial decision with greater clarity.
            </p>

            <Link
              to="/register"
              className="btn-primary mt-9 rounded-lg px-6 py-3.5 text-sm shadow-md shadow-primary/10 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Get Started with LABHA
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant/70 bg-white px-5 py-9">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="transition-opacity hover:opacity-80">
              <Logo />
            </div>

            <p className="mt-3 max-w-xs text-xs leading-6 text-on-surface-variant">
              Your money. Your insights. Your control.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-on-surface-variant">
            <a href="#features" className="transition hover:text-primary">
              Features
            </a>

            <Link to="/login" className="transition hover:text-primary">
              Login
            </Link>

            <Link to="/register" className="transition hover:text-primary">
              Get Started
            </Link>

            <Link
              to="/privacy-policy"
              className="transition hover:text-primary"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-of-service"
              className="transition hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1180px] border-t border-outline-variant/70 pt-5 text-xs text-on-surface-variant">
          © {new Date().getFullYear()} LABHA. All rights reserved.
        </div>
      </footer>

      {/* Go to Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Go to top"
        title="Go to top"
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-xl active:scale-95 ${
          showGoToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={21} />
      </button>
    </div>
  );
}
