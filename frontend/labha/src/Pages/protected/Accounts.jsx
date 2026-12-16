import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Check,
  CreditCard,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Smartphone,
  Wallet,
  X,
} from "lucide-react";

import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Demo account data
const initialAccounts = [
  {
    id: 1,
    name: "HDFC Bank",
    type: "Bank",
    institution: "HDFC Bank",
    balance: 18500,
    number: "•••• 4582",
  },
  {
    id: 2,
    name: "Physical Cash",
    type: "Cash",
    institution: "Cash in hand",
    balance: 4200,
    number: "",
  },
  {
    id: 3,
    name: "Google Pay",
    type: "UPI",
    institution: "Google Pay",
    balance: 5750,
    number: "manoj@okaxis",
  },
  {
    id: 4,
    name: "PhonePe Wallet",
    type: "Wallet",
    institution: "PhonePe",
    balance: 4000,
    number: "•••• 8921",
  },
];

// Account type options
const accountTypes = ["Bank", "UPI", "Wallet", "Cash", "Other"];

// Currency formatter
function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

// Get account icon
function getAccountIcon(type) {
  switch (type) {
    case "Bank":
      return Building2;
    case "UPI":
      return Smartphone;
    case "Wallet":
      return Wallet;
    case "Cash":
      return Banknote;
    default:
      return CreditCard;
  }
}

// Get account icon background
function getAccountColor(type) {
  switch (type) {
    case "Bank":
      return "bg-blue-100 text-blue-600";
    case "UPI":
      return "bg-purple-100 text-purple-600";
    case "Wallet":
      return "bg-orange-100 text-orange-600";
    case "Cash":
      return "bg-green-100 text-green-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

// Summary card
function SummaryCard({ title, amount, description, icon: Icon }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">{title}</p>

        <div className="w-10 h-10 rounded-lg bg-primary-container text-primary flex items-center justify-center">
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-on-surface mt-4">{amount}</h3>

      <p className="text-xs text-on-surface-variant mt-2">{description}</p>
    </div>
  );
}

// Account card
function AccountCard({ account, onEdit }) {
  const Icon = getAccountIcon(account.type);

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${getAccountColor(account.type)}`}
        >
          <Icon size={23} />
        </div>

        <button
          onClick={() => onEdit(account)}
          aria-label={`Edit ${account.name}`}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container transition"
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="mt-5">
        <p className="text-base font-semibold text-on-surface">
          {account.name}
        </p>

        <p className="text-xs text-on-surface-variant mt-1">
          {account.institution}
        </p>
      </div>

      <div className="border-t border-outline-variant mt-5 pt-4">
        <p className="text-xs text-on-surface-variant">Available balance</p>

        <p className="text-xl font-semibold text-on-surface mt-1">
          {formatCurrency(account.balance)}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-on-surface-variant">
            {account.number || account.type}
          </span>

          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant">
            {account.type}
          </span>
        </div>
      </div>
    </div>
  );
}

// Add or edit account modal
function AccountModal({ account, onClose, onSave }) {
  const [name, setName] = useState(account?.name || "");
  const [type, setType] = useState(account?.type || "Bank");
  const [institution, setInstitution] = useState(account?.institution || "");
  const [balance, setBalance] = useState(
    account ? String(account.balance) : "",
  );
  const [number, setNumber] = useState(account?.number || "");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || balance === "" || Number(balance) < 0) {
      return;
    }

    onSave({
      id: account?.id,
      name: name.trim(),
      type,
      institution: institution.trim() || type,
      balance: Number(balance),
      number: number.trim(),
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-on-surface">
              {account ? "Edit Account" : "Add Account"}
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              {account
                ? "Update your account details."
                : "Add a new account to track your money."}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Account Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. SBI Savings"
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Account Type
            </label>

            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              {accountTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Institution / Provider
            </label>

            <input
              type="text"
              value={institution}
              onChange={(event) => setInstitution(event.target.value)}
              placeholder="e.g. State Bank of India"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              {account ? "Current Balance" : "Opening Balance"}
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              value={balance}
              onChange={(event) => setBalance(event.target.value)}
              placeholder="Enter amount"
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Account Number / UPI ID
              <span className="font-normal text-on-surface-variant">
                {" "}
                (Optional)
              </span>
            </label>

            <input
              type="text"
              value={number}
              onChange={(event) => setNumber(event.target.value)}
              placeholder="e.g. •••• 1234"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition"
            >
              {account ? "Save Changes" : "Add Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Transfer money modal
function TransferModal({ accounts, onClose, onTransfer }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const transferAmount = Number(amount);
    const sourceAccount = accounts.find(
      (account) => account.id === Number(from),
    );
    const destinationAccount = accounts.find(
      (account) => account.id === Number(to),
    );

    if (!sourceAccount || !destinationAccount) {
      setError("Please select both accounts.");
      return;
    }

    if (sourceAccount.id === destinationAccount.id) {
      setError("Choose two different accounts.");
      return;
    }

    if (!transferAmount || transferAmount <= 0) {
      setError("Enter a valid transfer amount.");
      return;
    }

    if (transferAmount > sourceAccount.balance) {
      setError("Insufficient balance in the source account.");
      return;
    }

    onTransfer(sourceAccount.id, destinationAccount.id, transferAmount);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-on-surface">
              Transfer Money
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              Move money between your accounts.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              From Account
            </label>

            <select
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select source account</option>

              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} — {formatCurrency(account.balance)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <div className="w-9 h-9 rounded-full bg-primary-container text-primary flex items-center justify-center">
              <ArrowDownLeft size={18} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              To Account
            </label>

            <select
              value={to}
              onChange={(event) => setTo(event.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select destination account</option>

              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Transfer Amount
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition"
            >
              Transfer Money
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Main Accounts page
export default function Accounts() {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);

  // Calculate account totals
  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0,
  );

  const bankBalance = accounts
    .filter((account) => account.type === "Bank")
    .reduce((total, account) => total + account.balance, 0);

  const cashBalance = accounts
    .filter((account) => account.type === "Cash")
    .reduce((total, account) => total + account.balance, 0);

  // Search and filter accounts
  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const matchesFilter =
        activeFilter === "All" || account.type === activeFilter;

      const matchesSearch =
        account.name.toLowerCase().includes(search.toLowerCase()) ||
        account.institution.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [accounts, activeFilter, search]);

  // Add or update account
  function handleSaveAccount(accountData) {
    if (accountData.id) {
      setAccounts((currentAccounts) =>
        currentAccounts.map((account) =>
          account.id === accountData.id ? accountData : account,
        ),
      );
    } else {
      setAccounts((currentAccounts) => [
        ...currentAccounts,
        {
          ...accountData,
          id: Date.now(),
        },
      ]);
    }

    setShowAccountModal(false);
    setEditingAccount(null);
  }

  // Transfer money between accounts
  function handleTransfer(fromId, toId, amount) {
    setAccounts((currentAccounts) =>
      currentAccounts.map((account) => {
        if (account.id === fromId) {
          return {
            ...account,
            balance: account.balance - amount,
          };
        }

        if (account.id === toId) {
          return {
            ...account,
            balance: account.balance + amount,
          };
        }

        return account;
      }),
    );

    setShowTransferModal(false);
  }

  function openEditModal(account) {
    setEditingAccount(account);
    setShowAccountModal(true);
  }

  function openAddModal() {
    setEditingAccount(null);
    setShowAccountModal(true);
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">Accounts</h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Manage your accounts and track your available money.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => setShowTransferModal(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition"
            >
              <ArrowLeftRight size={17} />
              Transfer
            </button>

            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition active:scale-95"
            >
              <Plus size={17} />
              Add Account
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Account summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <ScrollReveal delay={100}>
          <SummaryCard
            title="Total Balance"
            amount={formatCurrency(totalBalance)}
            description="Across all your accounts"
            icon={Wallet}
          />
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <SummaryCard
            title="Bank Balance"
            amount={formatCurrency(bankBalance)}
            description="Money in bank accounts"
            icon={Building2}
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <SummaryCard
            title="Physical Cash"
            amount={formatCurrency(cashBalance)}
            description="Cash currently in hand"
            icon={Banknote}
          />
        </ScrollReveal>
      </section>

      {/* Account list */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          {/* Section heading */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-on-surface">
                My Accounts
              </h2>

              <p className="text-sm text-on-surface-variant mt-1">
                {accounts.length} accounts available
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search accounts..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
            {["All", ...accountTypes].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  activeFilter === filter
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Account cards */}
          {filteredAccounts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredAccounts.map((account, index) => (
                <ScrollReveal
                  key={account.id}
                  delay={Math.min(index * 80, 320)}
                >
                  <AccountCard account={account} onEdit={openEditModal} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mx-auto text-on-surface-variant">
                <Wallet size={25} />
              </div>

              <h3 className="text-base font-semibold text-on-surface mt-4">
                No accounts found
              </h3>

              <p className="text-sm text-on-surface-variant mt-1">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* Account information */}
      <ScrollReveal delay={150}>
        <div className="flex items-start gap-3 p-4 rounded-xl border border-outline-variant bg-surface-container-low">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-primary-container text-primary flex items-center justify-center">
            <Check size={18} />
          </div>

          <div>
            <p className="text-sm font-medium text-on-surface">
              Keep your balances up to date
            </p>

            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Account balances are updated when you add, edit, or transfer
              money. Once transactions are connected, balances will be
              calculated automatically from your financial activity.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Add / Edit modal */}
      {showAccountModal && (
        <AccountModal
          account={editingAccount}
          onClose={() => {
            setShowAccountModal(false);
            setEditingAccount(null);
          }}
          onSave={handleSaveAccount}
        />
      )}

      {/* Transfer modal */}
      {showTransferModal && (
        <TransferModal
          accounts={accounts}
          onClose={() => setShowTransferModal(false)}
          onTransfer={handleTransfer}
        />
      )}
    </div>
  );
}
