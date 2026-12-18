import { Link } from "react-router-dom";
import Logo from "../../components/common/Logo.jsx";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "1. About LABHA",
    content:
      "LABHA is a personal finance tracking application designed to help users record expenses, manage budgets, organize accounts, and understand their financial habits. LABHA is a tracking and organization tool, not a financial institution.",
  },
  {
    title: "2. User Accounts",
    content:
      "You are responsible for maintaining the confidentiality of your account credentials and for activities performed through your account. You agree to provide accurate information during registration and to keep your account details up to date.",
  },
  {
    title: "3. Acceptable Use",
    content:
      "You agree to use LABHA for lawful personal financial tracking and management. You must not attempt to access another user's account, interfere with the application's operation, exploit security vulnerabilities, or use the service for unlawful purposes.",
  },
  {
    title: "4. Financial Information",
    content:
      "Information entered into LABHA is intended to help you track and organize your finances. The application does not provide professional financial, investment, tax, or legal advice. You are responsible for the accuracy of the information you enter and for your own financial decisions.",
  },
  {
    title: "5. Data and Account Security",
    content:
      "We aim to protect account information and financial records using appropriate security measures. However, no online system can guarantee absolute security. You should avoid sharing your credentials and use a secure device when accessing your account.",
  },
  {
    title: "6. Availability and Changes",
    content:
      "LABHA may be updated, modified, temporarily unavailable, or discontinued as the application develops. Features may change over time, and we may update these Terms to reflect changes to the service.",
  },
  {
    title: "7. Limitation of Responsibility",
    content:
      "LABHA is provided as a personal tracking tool. To the extent permitted by applicable law, we are not responsible for financial decisions, losses resulting from inaccurate user-entered records, service interruptions, or unauthorized access arising from circumstances beyond reasonable control.",
  },
  {
    title: "8. Contact",
    content:
      "If you have questions about these Terms, please contact the LABHA application administrator through the contact details provided with the application.",
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#080D18] text-slate-200">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0B1220]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          {/* Logo */}
          <Link
            to="/"
            aria-label="LABHA Home"
            className="flex shrink-0 items-center rounded-xl border border-white/10 bg-white px-3 py-2 shadow-sm transition hover:shadow-md"
          >
            <Logo />
          </Link>

          {/* Back to Home */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        {/* Page Heading */}
        <div className="mb-12">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
            <ShieldCheck size={24} />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            LABHA Legal
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            These terms explain the conditions for using LABHA and the
            responsibilities associated with your account.
          </p>

          <p className="mt-5 text-xs font-medium text-slate-500">
            Last updated: December 17, 2026
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-b border-white/10 pb-8"
            >
              <h2 className="mb-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                {section.title}
              </h2>

              <p className="text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        {/* Terms Notice */}
        <div className="mt-12 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.06] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="mt-1 shrink-0 text-cyan-300" />

            <p className="text-sm leading-7 text-slate-400">
              By creating an account or using LABHA, you acknowledge that you
              have read and understood these Terms.
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            <ArrowLeft size={16} />
            Return to LABHA Home
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0B1220] px-5 py-7 text-center">
        <p className="text-xs text-slate-500 sm:text-sm">
          © 2026 LABHA. Personal finance, made clearer.
        </p>
      </footer>
    </div>
  );
}
