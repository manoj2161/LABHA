import { Link } from "react-router-dom";
import Logo from "../../components/common/Logo.jsx";
import { ArrowLeft, LockKeyhole } from "lucide-react";

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "LABHA may collect information you provide when creating an account, such as your name and email address. Information you enter into the application may include expenses, income records, account names, categories, budgets, and other personal finance details.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "Information is used to provide the application's features, maintain your account, display financial summaries, organize transactions, manage budgets, and improve the application's functionality and reliability.",
  },
  {
    title: "3. Storage of Financial Data",
    content:
      "Your financial records are stored as application data to support tracking and reporting features. Because this information may be personal, you should only enter information you are comfortable storing in the application.",
  },
  {
    title: "4. Security",
    content:
      "LABHA aims to use reasonable security measures to protect account and financial information. No method of electronic storage or internet transmission is completely secure, and absolute security cannot be guaranteed.",
  },
  {
    title: "5. Sharing of Information",
    content:
      "Personal information should not be shared with third parties except where necessary to operate the application, comply with applicable law, protect the service, or where you have given permission. The application's actual hosting and service providers may process data as part of its operation.",
  },
  {
    title: "6. Cookies and Authentication",
    content:
      "LABHA may use browser cookies or similar technologies to maintain authentication and help keep your account signed in. These technologies are used to support application functionality.",
  },
  {
    title: "7. Data Retention and Account Deletion",
    content:
      "Your information may be retained while your account is active or as needed to operate the application. If account deletion or data removal is available, you may use the provided account controls or contact the application administrator to request assistance.",
  },
  {
    title: "8. Your Responsibility",
    content:
      "You are responsible for the accuracy of the financial information you enter and for protecting access to your account. Do not enter another person's personal financial information without appropriate permission.",
  },
  {
    title: "9. Changes to This Policy",
    content:
      "This Privacy Policy may be updated as LABHA develops or its data practices change. Updates will be reflected on this page with a revised date.",
  },
  {
    title: "10. Contact",
    content:
      "If you have questions or concerns about privacy or your information, contact the LABHA application administrator through the contact details provided with the application.",
  },
];

export default function PrivacyPolicy() {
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
            <LockKeyhole size={24} />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            LABHA Legal
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Your financial information is personal. This policy explains how
            LABHA handles information used to provide its finance tracking
            features.
          </p>

          <p className="mt-5 text-xs font-medium text-slate-500">
            Last updated: December 17, 2026
          </p>
        </div>

        {/* Policy Sections */}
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

        {/* Notice */}
        <div className="mt-12 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.06] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <LockKeyhole size={18} className="mt-1 shrink-0 text-cyan-300" />

            <p className="text-sm leading-7 text-slate-400">
              By using LABHA, you acknowledge that information may be processed
              as described in this policy to provide the application's
              functionality.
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
