import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  Banknote,
  Building2,
  Check,
  CreditCard,
  MoreHorizontal,
  Plus,
  Search,
  Smartphone,
  Wallet,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import api from "../../api/axios";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Account types used by the backend
const accountTypes = [
  { label: "Bank", value: "bank" },
  { label: "UPI", value: "upi" },
  { label: "Wallet", value: "wallet" },
  { label: "Cash", value: "cash" },
];

// Currency formatter
function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

// Convert backend account type to UI label
function getAccountTypeLabel(type) {
  return accountTypes.find((item) => item.value === type)?.label || type;
}

// Get account icon
function getAccountIcon(type) {
  switch (type) {
    case "bank":
      return Building2;
    case "upi":
      return Smartphone;
    case "wallet":
      return Wallet;
    case "cash":
      return Banknote;
    default:
      return CreditCard;
  }
}

// Get account icon background
function getAccountColor(type) {
  switch (type) {
    case "bank":
      return "bg-blue-100 text-blue-600";
    case "upi":
      return "bg-purple-100 text-purple-600";
    case "wallet":
      return "bg-orange-100 text-orange-600";
    case "cash":
      return "bg-green-100 text-green-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

// Summary card
function SummaryCard({ title, amount, description, icon: Icon, iconColor }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">{title}</p>

        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconColor}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-on-surface mt-4">{amount}</h3>

      <p className="text-xs text-on-surface-variant mt-2">{description}</p>
    </div>
  );
}

// Account card
function AccountCard({ account, onEdit, onDelete }) {
  const Icon = getAccountIcon(account.type);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${getAccountColor(account.type)}`}
        >
          <Icon size={23} />
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            aria-label={`Account options for ${account.name}`}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container transition"
          >
            <MoreHorizontal size={20} />
          </button>

          {showMenu && (
            <>
              <button
                className="fixed inset-0 z-10 cursor-default"
                aria-label="Close account menu"
                onClick={() => setShowMenu(false)}
              />

              <div className="absolute right-0 top-10 z-20 w-44 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg p-1">
                <button
                  onClick={() => {
                    setShowMenu(false);
                    onEdit(account);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-on-surface rounded-lg hover:bg-surface-container transition"
                >
                  <Pencil size={16} />
                  Edit Account
                </button>

                <button
                  onClick={() => {
                    setShowMenu(false);
                    onDelete(account);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 rounded-lg hover:bg-red-50 transition"
                >
                  <Trash2 size={16} />
                  Delete Account
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-base font-semibold text-on-surface">
          {account.name}
        </p>

        <p className="text-xs text-on-surface-variant mt-1">
          {getAccountTypeLabel(account.type)}
        </p>
      </div>

      <div className="border-t border-outline-variant mt-5 pt-4">
        <p className="text-xs text-on-surface-variant">Available balance</p>

        <p className="text-xl font-semibold text-on-surface mt-1">
          {formatCurrency(account.currentBalance)}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-on-surface-variant">
            {getAccountTypeLabel(account.type)}
          </span>

          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant">
            {getAccountTypeLabel(account.type)}
          </span>
        </div>
      </div>
    </div>
  );
}

// Add or edit account modal
function AccountModal({ account, onClose, onSave, saving, error }) {
  const [name, setName] = useState(account?.name || "");
  const [type, setType] = useState(account?.type || "bank");
  const [balance, setBalance] = useState(
    account ? String(account.openingBalance || 0) : "0",
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || balance === "" || Number(balance) < 0) {
      return;
    }

    onSave({
      name: name.trim(),
      type,
      openingBalance: Number(balance),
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
            type="button"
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
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Opening Balance
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              value={balance}
              onChange={(event) => setBalance(event.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />

            <p className="text-xs text-on-surface-variant mt-1">
              The starting balance before recorded transactions.
            </p>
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
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              {saving ? "Saving..." : account ? "Save Changes" : "Add Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Transfer money modal
function TransferModal({ accounts, onClose, onTransfer, saving, error }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const transferAmount = Number(amount);

    if (!from || !to) {
      return;
    }

    if (from === to) {
      return;
    }

    if (!transferAmount || transferAmount <= 0) {
      return;
    }

    onTransfer({
      account: from,
      toAccount: to,
      amount: transferAmount,
      description: description.trim(),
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
              Transfer Money
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              Move money between your accounts.
            </p>
          </div>

          <button
            type="button"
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
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select source account</option>

              {accounts.map((account) => (
                <option key={account._id} value={account._id}>
                  {account.name} — {formatCurrency(account.currentBalance)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <div className="w-9 h-9 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center">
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
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select destination account</option>

              {accounts.map((account) => (
                <option key={account._id} value={account._id}>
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
              required
              placeholder="Enter amount"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Description (Optional)
            </label>

            <input
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="e.g. Bank to cash"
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
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              {saving ? "Transferring..." : "Transfer Money"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Delete account confirmation modal
function DeleteAccountModal({ account, onClose, onConfirm, deleting, error }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-semibold text-on-surface">
              Delete Account
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              This account will be deactivated.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="bg-red-50 border border-red-100 rounded-xl p-4">
          <p className="text-sm text-red-700">
            Are you sure you want to deactivate{" "}
            <span className="font-semibold">{account.name}</span>?
          </p>

          <p className="text-xs text-red-600 mt-2 leading-relaxed">
            This account will be removed from your active accounts. Its
            historical transactions will remain saved.
          </p>
        </div>

        {error && <p className="text-sm text-red-500 mt-4">{error}</p>}

        <div className="flex gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete Account"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Main Accounts page
export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [editingAccount, setEditingAccount] = useState(null);
  const [deletingAccount, setDeletingAccount] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  // Fetch accounts from backend
  async function fetchAccounts() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/accounts");
      setAccounts(response.data.accounts || []);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load accounts.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAccounts();
  }, []);

  // Calculate account totals
  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.currentBalance || 0),
    0,
  );

  const bankBalance = accounts
    .filter((account) => account.type === "bank")
    .reduce((total, account) => total + Number(account.currentBalance || 0), 0);

  const cashBalance = accounts
    .filter((account) => account.type === "cash")
    .reduce((total, account) => total + Number(account.currentBalance || 0), 0);

  // Search and filter accounts
  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const matchesFilter =
        activeFilter === "All" || account.type === activeFilter;

      const matchesSearch = account.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [accounts, activeFilter, search]);

  // Add or update account through backend
  async function handleSaveAccount(accountData) {
    try {
      setSaving(true);
      setModalError("");

      if (editingAccount) {
        await api.put(`/accounts/${editingAccount._id}`, accountData);
      } else {
        await api.post("/accounts", accountData);
      }

      await fetchAccounts();

      setShowAccountModal(false);
      setEditingAccount(null);
    } catch (error) {
      setModalError(error.response?.data?.message || "Failed to save account.");
    } finally {
      setSaving(false);
    }
  }

  // Deactivate account through backend
  async function handleDeleteAccount() {
    if (!deletingAccount) {
      return;
    }

    try {
      setDeleting(true);
      setDeleteError("");

      await api.delete(`/accounts/${deletingAccount._id}`);

      await fetchAccounts();

      setShowDeleteModal(false);
      setDeletingAccount(null);
    } catch (error) {
      setDeleteError(
        error.response?.data?.message || "Failed to delete account.",
      );
    } finally {
      setDeleting(false);
    }
  }

  // Create a transfer transaction through backend
  async function handleTransfer(transferData) {
    try {
      setSaving(true);
      setModalError("");

      await api.post("/transactions", {
        type: "transfer",
        amount: transferData.amount,
        account: transferData.account,
        toAccount: transferData.toAccount,
        description: transferData.description,
        date: new Date().toISOString(),
      });

      await fetchAccounts();

      setShowTransferModal(false);
    } catch (error) {
      setModalError(
        error.response?.data?.message || "Failed to transfer money.",
      );
    } finally {
      setSaving(false);
    }
  }

  function openEditModal(account) {
    setEditingAccount(account);
    setModalError("");
    setShowAccountModal(true);
  }

  function openAddModal() {
    setEditingAccount(null);
    setModalError("");
    setShowAccountModal(true);
  }

  function openDeleteModal(account) {
    setDeletingAccount(account);
    setDeleteError("");
    setShowDeleteModal(true);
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
              onClick={() => {
                setModalError("");
                setShowTransferModal(true);
              }}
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

      {/* Loading state */}
      {loading && (
        <div className="text-center py-10 text-sm text-on-surface-variant">
          Loading accounts...
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 text-center">
          <p className="text-sm text-red-500">{error}</p>

          <button
            onClick={fetchAccounts}
            className="mt-3 px-4 py-2 rounded-lg bg-primary text-on-primary text-sm"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Account summary */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <ScrollReveal delay={100}>
              <SummaryCard
                title="Total Balance"
                amount={formatCurrency(totalBalance)}
                description="Across all your accounts"
                icon={Wallet}
                iconColor="bg-blue-100 text-blue-600"
              />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <SummaryCard
                title="Bank Balance"
                amount={formatCurrency(bankBalance)}
                description="Money in bank accounts"
                icon={Building2}
                iconColor="bg-indigo-100 text-indigo-600"
              />
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <SummaryCard
                title="Physical Cash"
                amount={formatCurrency(cashBalance)}
                description="Cash currently in hand"
                icon={Banknote}
                iconColor="bg-green-100 text-green-600"
              />
            </ScrollReveal>
          </section>

          {/* Account list */}
          <ScrollReveal delay={100}>
            <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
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
                {["All", ...accountTypes.map((item) => item.value)].map(
                  (filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                        activeFilter === filter
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      {filter === "All" ? "All" : getAccountTypeLabel(filter)}
                    </button>
                  ),
                )}
              </div>

              {/* Account cards */}
              {filteredAccounts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredAccounts.map((account, index) => (
                    <ScrollReveal
                      key={account._id}
                      delay={Math.min(index * 80, 320)}
                    >
                      <AccountCard
                        account={account}
                        onEdit={openEditModal}
                        onDelete={openDeleteModal}
                      />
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
                    Try changing your search or filter, or add an account.
                  </p>
                </div>
              )}
            </section>
          </ScrollReveal>

          {/* Account information */}
          <ScrollReveal delay={150}>
            <div className="flex items-start gap-3 p-4 rounded-xl border border-outline-variant bg-surface-container-low">
              <div className="w-9 h-9 shrink-0 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                <Check size={18} />
              </div>

              <div>
                <p className="text-sm font-medium text-on-surface">
                  Balances update automatically
                </p>

                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Account balances are calculated from opening balances and
                  recorded financial transactions. Transfers are recorded as
                  transactions instead of changing balances only in the page.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </>
      )}

      {/* Add / Edit modal */}
      {showAccountModal && (
        <AccountModal
          account={editingAccount}
          onClose={() => {
            setShowAccountModal(false);
            setEditingAccount(null);
          }}
          onSave={handleSaveAccount}
          saving={saving}
          error={modalError}
        />
      )}

      {/* Transfer modal */}
      {showTransferModal && (
        <TransferModal
          accounts={accounts}
          onClose={() => setShowTransferModal(false)}
          onTransfer={handleTransfer}
          saving={saving}
          error={modalError}
        />
      )}

      {/* Delete confirmation modal */}
      {showDeleteModal && deletingAccount && (
        <DeleteAccountModal
          account={deletingAccount}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingAccount(null);
          }}
          onConfirm={handleDeleteAccount}
          deleting={deleting}
          error={deleteError}
        />
      )}
    </div>
  );
}
