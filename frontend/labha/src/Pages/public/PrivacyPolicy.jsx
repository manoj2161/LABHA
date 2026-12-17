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
            <LockKeyhole size={25} />
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            LABHA Legal
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            Your financial information is personal. This policy explains how
            LABHA handles information used to provide its finance tracking
            features.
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
            By using LABHA, you acknowledge that information may be processed as
            described in this policy to provide the application's functionality.
          </p>
        </div>
      </main>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-500">
        © 2026 LABHA. Personal finance, made clearer.
      </footer>
    </div>
  );
}
