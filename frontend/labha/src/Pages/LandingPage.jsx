import { Link } from "react-router-dom";
import { ArrowRight, ReceiptText, TrendingUp, PieChart, Wallet, ChartNoAxesCombined, Handshake, ShieldCheck, CircleCheck } from "lucide-react";
import Logo from "../components/common/Logo";

const features = [
  [ReceiptText, "Expense Tracking", "Record spending and understand where your money goes."],
  [TrendingUp, "Income Management", "Keep your income sources organized in one place."],
  [PieChart, "Budget Planning", "Set category limits and track your progress."],
  [Wallet, "Multiple Accounts", "See your bank, wallet, UPI and cash balances together."],
  [ChartNoAxesCombined, "Reports & Insights", "Understand patterns with clear financial summaries."],
  [Handshake, "Lending & Borrowing", "Keep track of money you lend and borrow."],
];

export default function LandingPage() {
  return <div className="min-h-screen bg-[#F6F7F9]">
    <header className="sticky top-0 z-30 border-b border-[#DFE2E8] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5">
        <Link to="/"><Logo /></Link>
        <nav className="hidden items-center gap-7 text-xs font-semibold text-[#5A606E] md:flex"><a href="#features">Features</a><a href="#how-it-works">How It Works</a><a href="#benefits">Benefits</a></nav>
        <div className="flex items-center gap-2"><Link to="/login" className="rounded px-3 py-2 text-xs font-semibold">Login</Link><Link to="/register" className="btn-primary">Get Started</Link></div>
      </div>
    </header>
    <main>
      <section className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="fade-in">
          <span className="inline-flex rounded-full border border-[#C9D4F2] bg-[#E8EEFC] px-3 py-1.5 text-[11px] font-semibold text-[#1E3A8A]">PERSONAL FINANCE, MADE CLEAR</span>
          <h1 className="display-font mt-6 max-w-xl text-[46px] font-semibold leading-[1.05] tracking-tight sm:text-[58px]">Take Control of Your Money.</h1>
          <p className="mt-5 max-w-lg text-[15px] leading-7 text-[#5A606E]">A calmer way to track your spending, manage budgets, organize accounts, and make more informed financial decisions.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/register" className="btn-primary px-5 py-3">Get Started — It's Free <ArrowRight size={15} /></Link><a href="#features" className="btn-secondary px-5 py-3">Explore Features</a></div>
          <p className="mt-5 text-xs text-[#737987]">Your money. Your insights. Your control.</p>
        </div>
        <div className="surface fade-in p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between"><div><p className="text-xs text-[#5A606E]">Total Available Balance</p><p className="display-font tabular mt-1 text-3xl font-semibold">₹2,45,680</p></div><span className="rounded bg-[#E8EEFC] px-2.5 py-1 text-[11px] font-semibold text-[#1E3A8A]">+12.4%</span></div>
          <div className="grid grid-cols-2 gap-3"><div className="border border-[#DFE2E8] p-3"><p className="text-xs text-[#5A606E]">Monthly Income</p><p className="tabular mt-2 text-xl font-semibold">₹1,12,500</p><p className="mt-1 text-[11px] text-[#15803D]">This month</p></div><div className="border border-[#DFE2E8] p-3"><p className="text-xs text-[#5A606E]">Monthly Expenses</p><p className="tabular mt-2 text-xl font-semibold">₹48,320</p><p className="mt-1 text-[11px] text-[#5A606E]">74% of budget</p></div></div>
          <div className="mt-3 border border-[#DFE2E8] p-4"><div className="flex justify-between text-xs font-semibold"><span>Spending Overview</span><span className="text-[#5A606E]">Dec 2026</span></div><div className="mt-5 flex h-28 items-end gap-3">{[42,65,52,80,58,92,72,60,86,68,96,74].map((h,i)=><div key={i} className="flex flex-1 items-end gap-1"><div className="w-1/2 bg-[#1E3A8A]" style={{height:`${h}%`}}/><div className="w-1/2 bg-[#A8B7DC]" style={{height:`${h*.55}%`}}/></div>)}</div></div>
        </div>
      </section>
      <section id="features" className="border-y border-[#DFE2E8] bg-white py-20"><div className="mx-auto max-w-[1180px] px-5"><div className="max-w-xl"><p className="text-[11px] font-semibold uppercase tracking-widest text-[#1E3A8A]">Everything in one place</p><h2 className="display-font mt-3 text-4xl font-semibold">Everything You Need to Manage Your Money</h2></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(([Icon,title,desc])=><article key={title} className="border border-[#DFE2E8] p-5"><Icon className="text-[#1E3A8A]" size={22}/><h3 className="mt-5 text-sm font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5A606E]">{desc}</p></article>)}</div></div></section>
      <section id="how-it-works" className="mx-auto max-w-[1180px] px-5 py-20"><p className="text-[11px] font-semibold uppercase tracking-widest text-[#1E3A8A]">A simple process</p><h2 className="display-font mt-3 text-4xl font-semibold">Managing Money Doesn't Have to Be Complicated</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{["Add Your Accounts","Track Your Transactions","Understand Your Finances"].map((x,i)=><div key={x}><span className="display-font text-4xl text-[#1E3A8A]">0{i+1}</span><h3 className="mt-4 font-semibold">{x}</h3><p className="mt-2 text-sm leading-6 text-[#5A606E]">Build a clear picture of your money with a few simple steps.</p></div>)}</div></section>
      <section id="benefits" className="bg-[#111318] py-16 text-white"><div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-8 px-5 md:flex-row md:items-center"><div><p className="text-xs font-semibold uppercase tracking-widest text-[#A9B9E7]">Built around your privacy</p><h2 className="display-font mt-3 text-4xl font-semibold">Your Financial Data Deserves Privacy</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/65">LABHA is designed as your personal finance workspace. Keep your records organized and in your control.</p></div><Link to="/register" className="inline-flex shrink-0 items-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-[#111318]">Start Taking Control <ArrowRight size={16}/></Link></div></section>
    </main>
    <footer className="bg-white px-5 py-8"><div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-4 text-xs text-[#5A606E] sm:flex-row"><Logo/><span>© 2026 LABHA. Your money. Your insights. Your control.</span><div className="flex gap-5"><a href="#features">Features</a><Link to="/login">Login</Link><Link to="/register">Get Started</Link></div></div></footer>
  </div>;
}