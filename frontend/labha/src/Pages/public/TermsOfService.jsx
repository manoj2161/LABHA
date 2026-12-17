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
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Logo />

          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <ShieldCheck size={25} />
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            LABHA Legal
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            These terms explain the conditions for using LABHA and the
            responsibilities associated with your account.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Last updated: December 17, 2026
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-b border-white/10 pb-8"
            >
              <h2 className="mb-3 text-xl font-semibold text-white">
                {section.title}
              </h2>

              <p className="leading-7 text-slate-400">{section.content}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-6">
          <p className="text-sm leading-6 text-slate-400">
            By creating an account or using LABHA, you acknowledge that you have
            read and understood these Terms.
          </p>
        </div>
      </main>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-500">
        © 2026 LABHA. Personal finance, made clearer.
      </footer>
    </div>
  );
}
