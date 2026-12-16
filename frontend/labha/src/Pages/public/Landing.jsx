import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../components/common/Logo.jsx";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

import {
  Menu,
  X,
  ShieldCheck,
  Receipt,
  ArrowDownLeft,
  PieChart,
  Landmark,
  BarChart3,
  Handshake,
  Eye,
  Target,
  FolderOpen,
  Lightbulb,
  Lock,
  EyeOff,
  Shield,
  SlidersHorizontal,
  ArrowUpRight,
  Utensils,
} from "lucide-react";

// Feature information
const features = [
  {
    icon: Receipt,
    title: "Expense Tracking",
    description:
      "Record and categorize your daily expenses without losing track of where your money goes.",
  },
  {
    icon: ArrowDownLeft,
    title: "Income Management",
    description:
      "Keep track of your salary, freelance earnings, and other sources of income.",
  },
  {
    icon: PieChart,
    title: "Budget Planning",
    description:
      "Set spending limits, monitor your progress, and avoid overspending.",
  },
  {
    icon: Landmark,
    title: "Multiple Accounts",
    description:
      "Manage your bank accounts, UPI, digital wallets, and cash in one place.",
  },
  {
    icon: BarChart3,
    title: "Reports & Insights",
    description:
      "Understand your spending patterns through clear reports and visual summaries.",
  },
  {
    icon: Handshake,
    title: "Lending & Borrowing",
    description:
      "Keep track of money you've lent or borrowed and monitor pending repayments.",
  },
];

// How it works information
const steps = [
  {
    number: "01",
    title: "Add Your Accounts",
    description:
      "Add your bank accounts, wallets, and cash balance to understand your financial picture.",
  },
  {
    number: "02",
    title: "Track Your Transactions",
    description: "Record your income, expenses, transfers, and repayments.",
  },
  {
    number: "03",
    title: "Understand Your Finances",
    description:
      "View your dashboard, monitor budgets, and make informed financial decisions.",
  },
];

// Benefits information
const benefits = [
  {
    icon: Eye,
    title: "Know where your money goes.",
    description:
      "Spot recurring leaks and category trends before the month ends.",
  },
  {
    icon: Target,
    title: "Stay within your budget.",
    description:
      "Get clear spending guidance and timely alerts near your limit.",
  },
  {
    icon: FolderOpen,
    title: "Keep all your accounts organized.",
    description:
      "Track bank accounts, UPI, digital wallets, cash, and settlements together.",
  },
  {
    icon: Lightbulb,
    title: "Make smarter financial decisions.",
    description: "Compare months, measure savings, and plan with real numbers.",
  },
];

// Category information for dashboard preview
const categories = [
  { name: "Food", amount: "₹15,460", percentage: "32%", width: "32%" },
  { name: "Shopping", amount: "₹10,630", percentage: "22%", width: "22%" },
  { name: "Bills", amount: "₹9,180", percentage: "19%", width: "19%" },
  {
    name: "Transportation",
    amount: "₹8,690",
    percentage: "18%",
    width: "18%",
  },
  {
    name: "Personal Care",
    amount: "₹4,360",
    percentage: "9%",
    width: "9%",
  },
];

// Reusable section heading
function SectionHeading({ title, description }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-10">
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#111318]">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm md:text-base leading-7 text-[#5A606E]">
          {description}
        </p>
      )}
    </div>
  );
}

// Hero dashboard preview
function DashboardPreview() {
  const chartData = [
    [72, 42],
    [76, 48],
    [80, 38],
    [84, 52],
    [86, 41],
    [93, 40],
  ];

  return (
    <div className="bg-white border border-[#DFE2E8] rounded-xl p-4 md:p-6 flex flex-col gap-4 shadow-sm">
      {/* Balance and income/expenses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-[#1E3A8A] text-white rounded-lg p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/90">Total Balance</span>

            <span className="text-xs px-2 py-1 rounded-full bg-white/15">
              +12.4%
            </span>
          </div>

          <p className="text-2xl font-semibold tabular-nums">₹2,45,680</p>

          <span className="text-xs text-white/80">
            Across all your accounts
          </span>
        </div>

        <div className="grid grid-rows-2 gap-3">
          <div className="bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#5A606E]">Monthly Income</p>

              <p className="text-lg font-semibold text-[#111318] tabular-nums">
                ₹1,12,500
              </p>
            </div>

            <div className="w-8 h-8 rounded-md bg-[#E8EEFC] text-[#1E3A8A] flex items-center justify-center">
              <ArrowDownLeft size={17} />
            </div>
          </div>

          <div className="bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#5A606E]">Monthly Expenses</p>

              <p className="text-lg font-semibold text-[#111318] tabular-nums">
                ₹48,320
              </p>
            </div>

            <div className="w-8 h-8 rounded-md bg-[#FEE2E2] text-[#B91C1C] flex items-center justify-center">
              <ArrowUpRight size={17} />
            </div>
          </div>
        </div>
      </div>

      {/* Spending chart and budget */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-7 bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#111318]">
              Spending Overview
            </h3>

            <div className="flex gap-3 text-xs text-[#5A606E]">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#1E3A8A]" />
                In
              </span>

              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#64748B]" />
                Out
              </span>
            </div>
          </div>

          <div className="h-24 grid grid-cols-6 gap-2 items-end mt-4">
            {chartData.map(([income, expense], index) => (
              <div
                key={index}
                className="flex items-end justify-center gap-1 h-full"
              >
                <div
                  className="w-2 bg-[#1E3A8A] rounded-t-sm chart-bar"
                  style={{ height: `${income}%` }}
                />

                <div
                  className="w-2 bg-[#64748B] rounded-t-sm chart-bar"
                  style={{ height: `${expense}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="sm:col-span-5 bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#111318]">
              Monthly Budget
            </h3>

            <span className="text-xs font-semibold text-[#1E3A8A]">74%</span>
          </div>

          <div>
            <p className="text-lg font-semibold text-[#111318] tabular-nums">
              ₹48,320
              <span className="text-xs font-normal text-[#5A606E]">
                {" "}
                / ₹65,000
              </span>
            </p>

            <div className="w-full h-2 bg-[#DFE2E8] rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-[#1E3A8A] rounded-full progress-bar" />
            </div>
          </div>

          <span className="text-xs text-[#1E3A8A]">₹16,680 remaining</span>
        </div>
      </div>

      {/* Recent transaction */}
      <div className="bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-[#DFE2E8] flex items-center justify-center">
            <Utensils size={16} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#111318]">
              Swiggy Instamart
            </p>

            <p className="text-xs text-[#5A606E]">Food</p>
          </div>
        </div>

        <span className="text-sm font-semibold text-[#111318] tabular-nums">
          -₹1,480
        </span>
      </div>
    </div>
  );
}

// Detailed dashboard preview
function DetailedDashboardPreview() {
  return (
    <section
      id="dashboard-preview"
      className="hidden lg:block bg-white border-y border-[#DFE2E8] py-16"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            title="Your Financial Picture, All in One Place"
            description="See your available balance, monthly cash flow, category spending, and budget progress at a single glance."
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <div className="bg-[#F6F7F9] border border-[#DFE2E8] rounded-xl p-6 grid grid-cols-12 gap-5">
            {/* Left column */}
            <div className="col-span-4 flex flex-col gap-4">
              <div className="bg-[#1E3A8A] text-white rounded-lg p-5">
                <p className="text-xs text-white/80">Total Available Balance</p>

                <p className="font-display text-3xl font-semibold mt-2 tabular-nums">
                  ₹2,45,680
                </p>

                <p className="text-xs text-white/80 mt-2">5 linked accounts</p>
              </div>

              <div className="bg-white border border-[#DFE2E8] rounded-lg p-5">
                <h3 className="text-sm font-semibold text-[#111318] mb-4">
                  Category-Wise Spending
                </h3>

                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#5A606E]">{category.name}</span>

                        <span className="font-semibold text-[#111318]">
                          {category.amount} ({category.percentage})
                        </span>
                      </div>

                      <div className="h-1.5 bg-[#ECEEF2] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1E3A8A] rounded-full"
                          style={{ width: category.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="col-span-8 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#DFE2E8] rounded-lg p-5">
                  <h3 className="text-sm font-semibold text-[#111318]">
                    Income vs Expenses
                  </h3>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mt-4">
                    <span className="text-lg font-semibold text-[#1E3A8A]">
                      +₹1,12,500
                    </span>

                    <span className="text-lg font-semibold text-[#111318]">
                      -₹48,320
                    </span>
                  </div>

                  <p className="text-xs text-[#5A606E] mt-3">
                    Net monthly savings: ₹64,180
                  </p>
                </div>

                <div className="bg-white border border-[#DFE2E8] rounded-lg p-5 flex flex-col justify-between gap-3">
                  <div className="flex justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#111318]">
                      Budget Progress
                    </h3>

                    <span className="text-xs text-[#1E3A8A]">74% used</span>
                  </div>

                  <div className="h-2.5 bg-[#ECEEF2] rounded-full overflow-hidden">
                    <div className="h-full w-[74%] bg-[#1E3A8A] rounded-full" />
                  </div>

                  <p className="text-xs text-[#5A606E]">
                    ₹48,320 spent of ₹65,000
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#DFE2E8] rounded-lg p-5">
                <h3 className="text-sm font-semibold text-[#111318] mb-3">
                  Recent Transactions
                </h3>

                <div className="divide-y divide-[#DFE2E8] text-sm">
                  <div className="py-3 flex justify-between gap-3">
                    <span className="text-[#5A606E]">
                      Swiggy Instamart • Food • 11 Dec
                    </span>

                    <span className="font-semibold">-₹1,480</span>
                  </div>

                  <div className="py-3 flex justify-between gap-3">
                    <span className="text-[#5A606E]">
                      Design Retainer • Income • 10 Dec
                    </span>

                    <span className="font-semibold text-[#1E3A8A]">
                      +₹28,000
                    </span>
                  </div>

                  <div className="py-3 flex justify-between gap-3">
                    <span className="text-[#5A606E]">
                      BESCOM Electricity • Bills • 08 Dec
                    </span>

                    <span className="font-semibold">-₹2,840</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Main landing page
export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#111318]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-[#111318] text-white border-b border-white/20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center bg-white px-2.5 py-1 rounded-md shrink-0"
            onClick={closeMenu}
          >
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {[
              ["Home", "#home"],
              ["Features", "#features"],
              ["How It Works", "#how-it-works"],
              ["Benefits", "#benefits"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-150"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/auth?mode=login"
              className="px-4 py-2 rounded-md text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Login
            </Link>

            <Link
              to="/auth?mode=register"
              className="px-4 py-2 rounded-md bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-white/10 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav className="md:hidden border-t border-white/15 px-4 py-4 flex flex-col gap-4 bg-[#111318] landing-enter">
            {[
              ["Home", "#home"],
              ["Features", "#features"],
              ["How It Works", "#how-it-works"],
              ["Benefits", "#benefits"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="text-sm text-white/80 hover:text-white"
              >
                {label}
              </a>
            ))}

            <div className="border-t border-white/15 pt-3 flex gap-3">
              <Link
                to="/auth?mode=login"
                onClick={closeMenu}
                className="text-sm font-semibold py-2"
              >
                Login
              </Link>

              <Link
                to="/auth?mode=register"
                onClick={closeMenu}
                className="text-sm font-semibold px-4 py-2 bg-[#1E3A8A] rounded-md"
              >
                Get Started
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero section */}
        <section
          id="home"
          className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-12 md:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <ScrollReveal className="lg:col-span-5">
            <div className="flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-sm bg-[#E8EEFC] text-[#172554]">
                <ShieldCheck size={16} />

                <span className="text-xs font-semibold">
                  Personal Finance for India (₹)
                </span>
              </div>

              <h1 className="font-display text-[30px] leading-9 md:text-[38px] md:leading-[44px] font-semibold tracking-tight text-[#111318]">
                Take Control of Your Money.
              </h1>

              <p className="text-base leading-7 text-[#5A606E]">
                Track your spending, manage your budgets, and make smarter
                financial decisions. Everything you need to understand and
                improve your financial habits, in one place.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/auth?mode=register"
                  className="px-5 py-3 rounded-md bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] hover:-translate-y-0.5 transition-all duration-200"
                >
                  Get Started – It's Free
                </Link>

                <a
                  href="#features"
                  className="px-5 py-3 rounded-md bg-white border border-[#DFE2E8] text-[#111318] text-sm font-semibold hover:bg-[#ECEEF2] transition-colors duration-200"
                >
                  Explore Features
                </a>
              </div>

              <p className="text-xs text-[#5A606E] pt-1">
                Your money. Your insights. Your control.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150} className="lg:col-span-7">
            <DashboardPreview />
          </ScrollReveal>
        </section>

        {/* Features section */}
        <section
          id="features"
          className="bg-white border-y border-[#DFE2E8] py-12 md:py-16"
        >
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <ScrollReveal>
              <SectionHeading
                title="Everything You Need to Manage Your Money"
                description="Simple tools to help you stay aware, organized, and financially confident."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <ScrollReveal key={feature.title} delay={index * 100}>
                    <article className="landing-card bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg p-5 flex items-start gap-4 h-full">
                      <div className="w-10 h-10 rounded-md bg-[#E8EEFC] text-[#1E3A8A] flex items-center justify-center shrink-0">
                        <Icon size={20} />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-[#111318]">
                          {feature.title}
                        </h3>

                        <p className="text-sm leading-6 text-[#5A606E] mt-1">
                          {feature.description}
                        </p>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-16"
        >
          <ScrollReveal>
            <SectionHeading title="Managing Money Doesn't Have to Be Complicated" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 150}>
                <article className="landing-card bg-white border border-[#DFE2E8] rounded-lg p-6 h-full">
                  <span className="text-sm font-semibold text-[#1E3A8A]">
                    Step {Number(step.number)}
                  </span>

                  <h3 className="text-base font-semibold text-[#111318] mt-2">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-[#5A606E] mt-2">
                    {step.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Detailed dashboard preview */}
        <DetailedDashboardPreview />

        {/* Benefits */}
        <section
          id="benefits"
          className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-16"
        >
          <ScrollReveal>
            <SectionHeading
              title="Build Better Financial Habits"
              description="Your financial picture, all in one place."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <ScrollReveal key={benefit.title} delay={index * 120}>
                  <article className="landing-card bg-white border border-[#DFE2E8] rounded-lg p-5 flex items-start gap-4 h-full">
                    <div className="w-10 h-10 rounded-md bg-[#E8EEFC] text-[#1E3A8A] flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#111318]">
                        {benefit.title}
                      </h3>

                      <p className="text-sm leading-6 text-[#5A606E] mt-1">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Privacy section */}
        <section
          id="privacy"
          className="bg-white border-y border-[#DFE2E8] py-12 md:py-16"
        >
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <ScrollReveal>
              <div className="max-w-2xl mb-8">
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#111318]">
                  Your Financial Data Deserves Privacy
                </h2>

                <p className="text-sm md:text-base leading-7 text-[#5A606E] mt-3">
                  LABHA is designed with privacy and security in mind. Your
                  financial records should remain accessible only to you.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                {
                  icon: Lock,
                  label: "Secure authentication",
                },
                {
                  icon: EyeOff,
                  label: "Private financial records",
                },
                {
                  icon: Shield,
                  label: "Protected account access",
                },
                {
                  icon: SlidersHorizontal,
                  label: "Personal control over your data",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <ScrollReveal key={item.label} delay={index * 100}>
                    <div className="landing-card bg-[#F6F7F9] border border-[#DFE2E8] rounded-lg p-4 flex flex-col gap-3 h-full">
                      <Icon size={21} className="text-[#1E3A8A]" />

                      <span className="text-xs md:text-sm font-semibold text-[#111318]">
                        {item.label}
                      </span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          id="get-started"
          className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-16"
        >
          <ScrollReveal>
            <div className="bg-[#E8EEFC] border border-[#DFE2E8] rounded-xl p-7 md:p-12 text-center flex flex-col items-center gap-4">
              <h2 className="font-display text-2xl md:text-4xl font-semibold text-[#172554] max-w-2xl">
                Start Taking Control of Your Money Today.
              </h2>

              <p className="text-sm md:text-base leading-7 text-[#172554]/80 max-w-xl">
                Build awareness, improve your spending habits, and move towards
                better financial decisions.
              </p>

              <Link
                to="/auth?mode=register"
                className="px-6 py-3 rounded-md bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Started for Free
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#DFE2E8]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center bg-white">
                <Logo />
              </Link>

              <p className="text-sm text-[#5A606E] mt-3 max-w-sm leading-6">
                A simpler way to understand, manage, and grow your money.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#111318] mb-3">
                Product
              </h3>

              <div className="flex flex-col gap-2 text-sm text-[#5A606E]">
                <a href="#features" className="hover:text-[#1E3A8A]">
                  Features
                </a>

                <a href="#how-it-works" className="hover:text-[#1E3A8A]">
                  How It Works
                </a>

                <a href="#dashboard-preview" className="hover:text-[#1E3A8A]">
                  Dashboard
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <h3 className="text-sm font-semibold text-[#111318] mb-3">
                  Account
                </h3>

                <div className="flex flex-col gap-2 text-sm text-[#5A606E]">
                  <Link to="/auth?mode=login" className="hover:text-[#1E3A8A]">
                    Login
                  </Link>

                  <Link
                    to="/auth?mode=register"
                    className="hover:text-[#1E3A8A]"
                  >
                    Get Started
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111318] mb-3">
                  Legal
                </h3>

                <div className="flex flex-col gap-2 text-sm text-[#5A606E]">
                  <a href="#privacy" className="hover:text-[#1E3A8A]">
                    Privacy Policy
                  </a>

                  <a href="#terms" className="hover:text-[#1E3A8A]">
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#DFE2E8] mt-8 pt-5">
            <p className="text-xs text-[#5A606E]">
              © 2026 LABHA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
