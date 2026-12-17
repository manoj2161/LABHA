import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown,
  Handshake,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageTitle from "../components/common/PageTitle";
import StatCard from "../components/common/StatCard";
import SectionCard from "../components/common/SectionCard";
import TransactionTable from "../components/common/TransactionTable";
import TransactionModal from "../components/common/TransactionModal";
import { useFinance } from "../context/FinanceContext";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { transactions, budgets } = useFinance();
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="fade-in">
      <PageTitle
        title={`Good morning, ${user?.name?.split(" ")[0] || "Aarav"}.`}
        subtitle="Here is your financial overview for December 2026."
        action={
          <button onClick={() => setShowModal(true)} className="btn-primary">
            <Plus size={15} /> Add Record Entry
          </button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          dark
          label="Total Available Balance"
          value="₹2,45,680"
          note="Across 5 accounts"
          icon={Wallet}
        />
        <StatCard
          label="Monthly Income"
          value="₹1,12,500"
          note="+8.2% from last month"
          trend="+8.2%"
          icon={TrendingUp}
        />
        <StatCard
          label="Monthly Expenses"
          value="₹48,320"
          note="74% of monthly budget"
          icon={TrendingDown}
        />
        <StatCard
          label="Receivables"
          value="₹27,500"
          note="Money owed to you"
          icon={Handshake}
        />
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        <SectionCard
          title="Cashflow Analytics"
          action={<span className="text-xs text-[#5A606E]">December 2026</span>}
          className="lg:col-span-7"
        >
          <div className="mb-4 flex gap-5 text-xs">
            <span className="flex items-center gap-2">
              <i className="h-2 w-2 bg-[#1E3A8A]" />
              Income
            </span>
            <span className="flex items-center gap-2">
              <i className="h-2 w-2 bg-[#A8B7DC]" />
              Expenses
            </span>
          </div>
          <div className="flex h-48 items-end justify-between gap-2 border-b border-[#DFE2E8] px-1">
            {[42, 58, 49, 74, 62, 88, 69, 55, 82, 70, 96, 78].map((h, i) => (
              <div
                key={i}
                className="flex h-full flex-1 items-end justify-center gap-1"
              >
                <div
                  className="w-2/5 bg-[#1E3A8A]"
                  style={{ height: `${h}%` }}
                />
                <div
                  className="w-2/5 bg-[#A8B7DC]"
                  style={{ height: `${h * 0.52}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[#737987]">
            <span>01 Dec</span>
            <span>05 Dec</span>
            <span>10 Dec</span>
            <span>15 Dec</span>
            <span>20 Dec</span>
            <span>31 Dec</span>
          </div>
        </SectionCard>
        <SectionCard
          title="December Budget Cap"
          action={
            <Link
              to="/app/budgets"
              className="text-xs font-semibold text-[#1E3A8A]"
            >
              Manage →
            </Link>
          }
          className="lg:col-span-5"
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="tabular text-3xl font-semibold">₹48,320</p>
              <p className="mt-1 text-xs text-[#5A606E]">of ₹65,000 spent</p>
            </div>
            <span className="text-2xl font-semibold text-[#1E3A8A]">74%</span>
          </div>
          <div className="mt-5 h-2 overflow-hidden bg-[#ECEEF2]">
            <div className="h-full bg-[#1E3A8A]" style={{ width: "74%" }} />
          </div>
          <div className="mt-4 flex justify-between text-xs">
            <span className="text-[#5A606E]">₹16,680 remaining</span>
            <span className="font-semibold">₹834 / day safe</span>
          </div>
          <div className="mt-5 border-t border-[#DFE2E8] pt-4">
            {budgets.slice(0, 3).map((b) => (
              <div key={b.name} className="mb-3 last:mb-0">
                <div className="mb-1 flex justify-between text-xs">
                  <span>{b.name}</span>
                  <span className="tabular text-[#5A606E]">
                    ₹{b.spent.toLocaleString("en-IN")} / ₹
                    {b.limit.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="h-1.5 bg-[#ECEEF2]">
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.min(100, (b.spent / b.limit) * 100)}%`,
                      background: b.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <SectionCard
          title="Recent Ledger"
          action={
            <Link
              to="/app/transactions"
              className="flex items-center gap-1 text-xs font-semibold text-[#1E3A8A]"
            >
              View all entries <ArrowRight size={13} />
            </Link>
          }
          className="lg:col-span-8"
        >
          <TransactionTable transactions={transactions.slice(0, 5)} />
        </SectionCard>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <SectionCard title="Quick Actions">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowModal(true)}
                className="btn-secondary"
              >
                <Plus size={14} /> Add Entry
              </button>
              <Link to="/app/accounts" className="btn-secondary">
                <Send size={14} /> Transfer
              </Link>
              <Link to="/app/people" className="btn-secondary">
                <Handshake size={14} /> Lend Money
              </Link>
              <Link to="/app/reports" className="btn-secondary">
                <ArrowUpRight size={14} /> Reports
              </Link>
            </div>
          </SectionCard>
          <SectionCard
            title="People & Settlements"
            action={
              <Link to="/app/people" className="text-xs text-[#1E3A8A]">
                Manage →
              </Link>
            }
          >
            <p className="text-xs text-[#5A606E]">
              You have{" "}
              <strong className="text-[#111318]">3 pending settlements</strong>.
            </p>
            <p className="mt-3 tabular text-2xl font-semibold">₹27,500</p>
            <p className="mt-1 text-xs text-[#5A606E]">
              Total money owed to you
            </p>
          </SectionCard>
        </div>
      </div>
      {showModal && <TransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
