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

const accountTypes = [
  { label: "Bank", value: "bank" },
  { label: "UPI", value: "upi" },
  { label: "Wallet", value: "wallet" },
  { label: "Cash", value: "cash" },
  { label: "Credit Card", value: "creditCard" },
];

function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

function getAccountTypeLabel(type) {
  return accountTypes.find((item) => item.value === type)?.label || type;
}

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
    case "creditCard":
      return CreditCard;
    default:
      return Wallet;
  }
}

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
    case "creditCard":
      return "bg-red-100 text-red-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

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

      <h3 className="text-2xl font-semibold text-on-surface mt-4">
        {formatCurrency(amount)}
      </h3>

      <p className="text-xs text-on-surface-variant mt-2">{description}</p>
    </div>
  );
}

function AccountCard({ account, onEdit, onDelete }) {
  const Icon = getAccountIcon(account.type);
  const [showMenu, setShowMenu] = useState(false);

  const isCreditCard = account.type === "creditCard";

  const outstandingBalance = Number(
    account.outstandingBalance ?? account.currentBalance ?? 0,
  );

  const availableCredit = Number(
    account.availableCredit ??
      Math.max(0, Number(account.creditLimit || 0) - outstandingBalance),
  );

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
            type="button"
            onClick={() => setShowMenu(!showMenu)}
            aria-label={`Account options for ${account.name}`}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container transition"
          >
            <MoreHorizontal size={20} />
          </button>

          {showMenu && (
            <>
              <button
                type="button"
                className="fixed inset-0 z-10 cursor-default"
                aria-label="Close account menu"
                onClick={() => setShowMenu(false)}
              />

              <div className="absolute right-0 top-10 z-20 w-44 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg p-1">
                <button
                  type="button"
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
                  type="button"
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
        {isCreditCard ? (
          <>
            <p className="text-xs text-on-surface-variant">
              Outstanding Balance
            </p>

            <p className="text-xl font-semibold text-red-600 mt-1">
              {formatCurrency(outstandingBalance)}
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex justify-between gap-2 text-sm">
                <span className="text-on-surface-variant">Credit Limit</span>
                <span className="font-medium text-on-surface">
                  {formatCurrency(account.creditLimit)}
                </span>
              </div>

              <div className="flex justify-between gap-2 text-sm">
                <span className="text-on-surface-variant">
                  Available Credit
                </span>
                <span className="font-medium text-green-600">
                  {formatCurrency(availableCredit)}
                </span>
              </div>

              {account.lastFourDigits && (
                <p className="text-xs text-on-surface-variant">
                  Card ending in •••• {account.lastFourDigits}
                </p>
              )}

              {account.billingCycleDay && (
                <p className="text-xs text-on-surface-variant">
                  Billing Cycle: Day {account.billingCycleDay}
                </p>
              )}

              {account.paymentDueDay && (
                <p className="text-xs text-on-surface-variant">
                  Payment Due: Day {account.paymentDueDay}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="text-xs text-on-surface-variant">Available Balance</p>

            <p className="text-xl font-semibold text-on-surface mt-1">
              {formatCurrency(account.currentBalance)}
            </p>
          </>
        )}

        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-on-surface-variant">Account Type</span>

          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant">
            {getAccountTypeLabel(account.type)}
          </span>
        </div>
      </div>
    </div>
  );
}

function AccountModal({ account, onClose, onSave, saving, error }) {
  const [name, setName] = useState(account?.name || "");
  const [type, setType] = useState(account?.type || "bank");

  const [balance, setBalance] = useState(
    account ? String(account.openingBalance || 0) : "0",
  );

  const [creditLimit, setCreditLimit] = useState(
    account?.creditLimit != null ? String(account.creditLimit) : "",
  );

  const [billingCycleDay, setBillingCycleDay] = useState(
    account?.billingCycleDay != null ? String(account.billingCycleDay) : "",
  );

  const [paymentDueDay, setPaymentDueDay] = useState(
    account?.paymentDueDay != null ? String(account.paymentDueDay) : "",
  );

  const [lastFourDigits, setLastFourDigits] = useState(
    account?.lastFourDigits || "",
  );

  const [validationError, setValidationError] = useState("");

  const isCreditCard = type === "creditCard";

  function handleSubmit(event) {
    event.preventDefault();
    setValidationError("");

    if (!name.trim()) {
      setValidationError("Please enter an account name.");
      return;
    }

    if (
      balance === "" ||
      !Number.isFinite(Number(balance)) ||
      Number(balance) < 0
    ) {
      setValidationError("Please enter a valid opening balance.");
      return;
    }

    if (isCreditCard && (creditLimit === "" || Number(creditLimit) <= 0)) {
      setValidationError("Please enter a valid credit limit.");
      return;
    }

    if (
      isCreditCard &&
      billingCycleDay !== "" &&
      (Number(billingCycleDay) < 1 || Number(billingCycleDay) > 31)
    ) {
      setValidationError("Billing cycle day must be between 1 and 31.");
      return;
    }

    if (
      isCreditCard &&
      paymentDueDay !== "" &&
      (Number(paymentDueDay) < 1 || Number(paymentDueDay) > 31)
    ) {
      setValidationError("Payment due day must be between 1 and 31.");
      return;
    }

    if (
      isCreditCard &&
      lastFourDigits !== "" &&
      !/^\d{4}$/.test(lastFourDigits)
    ) {
      setValidationError("Card digits must contain exactly 4 numbers.");
      return;
    }

    const accountData = {
      name: name.trim(),
      type,
      openingBalance: Number(balance),
    };

    if (isCreditCard) {
      accountData.creditLimit = Number(creditLimit);
      accountData.billingCycleDay =
        billingCycleDay === "" ? null : Number(billingCycleDay);
      accountData.paymentDueDay =
        paymentDueDay === "" ? null : Number(paymentDueDay);
      accountData.lastFourDigits = lastFourDigits || null;
    }

    onSave(accountData);
  }

  const inputClass =
    "w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6"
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
              placeholder={
                isCreditCard ? "e.g. HDFC Credit Card" : "e.g. SBI Savings"
              }
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Account Type
            </label>

            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className={`${inputClass} bg-surface-container-lowest`}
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
              {isCreditCard ? "Opening Outstanding Balance" : "Opening Balance"}
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              value={balance}
              onChange={(event) => setBalance(event.target.value)}
              required
              className={inputClass}
            />

            <p className="text-xs text-on-surface-variant mt-1">
              {isCreditCard
                ? "Enter the existing outstanding amount on this card."
                : "The starting balance before recorded transactions."}
            </p>
          </div>

          {isCreditCard && (
            <div className="space-y-4 rounded-xl border border-red-100 bg-red-50/50 p-4">
              <div className="flex items-center gap-2 text-red-600">
                <CreditCard size={18} />
                <h3 className="text-sm font-semibold">Credit Card Details</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">
                  Credit Limit
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={creditLimit}
                  onChange={(event) => setCreditLimit(event.target.value)}
                  placeholder="e.g. 50000"
                  required
                  className={`${inputClass} bg-surface-container-lowest`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">
                  Billing Cycle Day
                </label>

                <input
                  type="number"
                  min="1"
                  max="31"
                  value={billingCycleDay}
                  onChange={(event) => setBillingCycleDay(event.target.value)}
                  placeholder="e.g. 5"
                  className={`${inputClass} bg-surface-container-lowest`}
                />

                <p className="text-xs text-on-surface-variant mt-1">
                  Day of the month your card statement is generated.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">
                  Payment Due Day
                </label>

                <input
                  type="number"
                  min="1"
                  max="31"
                  value={paymentDueDay}
                  onChange={(event) => setPaymentDueDay(event.target.value)}
                  placeholder="e.g. 20"
                  className={`${inputClass} bg-surface-container-lowest`}
                />

                <p className="text-xs text-on-surface-variant mt-1">
                  Day of the month your card payment is due.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">
                  Last 4 Digits (Optional)
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength="4"
                  value={lastFourDigits}
                  onChange={(event) =>
                    setLastFourDigits(event.target.value.replace(/\D/g, ""))
                  }
                  placeholder="e.g. 4821"
                  className={`${inputClass} bg-surface-container-lowest`}
                />
              </div>
            </div>
          )}

          {(validationError || error) && (
            <p className="text-sm text-red-500">{validationError || error}</p>
          )}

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

function TransferModal({ accounts, onClose, onTransfer, saving, error }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const sourceAccounts = accounts.filter(
    (account) => account.type !== "creditCard",
  );

  const destinationAccounts = accounts.filter(
    (account) => account._id !== from,
  );

  function handleSubmit(event) {
    event.preventDefault();

    const transferAmount = Number(amount);

    if (!from || !to || from === to) {
      return;
    }

    if (!Number.isFinite(transferAmount) || transferAmount <= 0) {
      return;
    }

    onTransfer({
      account: from,
      toAccount: to,
      amount: transferAmount,
      description: description.trim(),
    });
  }

  const inputClass =
    "w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-on-surface">
              Transfer Money
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              Move money between accounts or repay a credit card.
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
              onChange={(event) => {
                setFrom(event.target.value);
                if (event.target.value === to) {
                  setTo("");
                }
              }}
              required
              className={inputClass}
            >
              <option value="">Select source account</option>

              {sourceAccounts.map((account) => (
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
              className={inputClass}
            >
              <option value="">Select destination account</option>

              {destinationAccounts.map((account) => (
                <option key={account._id} value={account._id}>
                  {account.name}
                  {account.type === "creditCard"
                    ? " · Credit Card Repayment"
                    : ""}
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
              className={inputClass}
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
              placeholder="e.g. Credit card bill payment"
              className={inputClass}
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
              disabled={saving || !from || !to || from === to}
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

  const totalBalance = accounts
    .filter((account) => account.type !== "creditCard")
    .reduce((total, account) => total + Number(account.currentBalance || 0), 0);

  const bankBalance = accounts
    .filter((account) => account.type === "bank")
    .reduce((total, account) => total + Number(account.currentBalance || 0), 0);

  const cashBalance = accounts
    .filter((account) => account.type === "cash")
    .reduce((total, account) => total + Number(account.currentBalance || 0), 0);

  const totalCreditCardDebt = accounts
    .filter((account) => account.type === "creditCard")
    .reduce(
      (total, account) =>
        total +
        Number(account.outstandingBalance ?? account.currentBalance ?? 0),
      0,
    );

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

  async function handleDeleteAccount() {
    if (!deletingAccount) return;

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
              type="button"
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
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition active:scale-95"
            >
              <Plus size={17} />
              Add Account
            </button>
          </div>
        </div>
      </ScrollReveal>

      {loading && (
        <div className="text-center py-10 text-sm text-on-surface-variant">
          Loading accounts...
        </div>
      )}

      {!loading && error && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 text-center">
          <p className="text-sm text-red-500">{error}</p>

          <button
            type="button"
            onClick={fetchAccounts}
            className="mt-3 px-4 py-2 rounded-lg bg-primary text-on-primary text-sm"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <ScrollReveal delay={100}>
              <SummaryCard
                title="Total Balance"
                amount={totalBalance}
                description="Cash and bank funds, excluding card debt"
                icon={Wallet}
                iconColor="bg-blue-100 text-blue-600"
              />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <SummaryCard
                title="Bank Balance"
                amount={bankBalance}
                description="Money in bank accounts"
                icon={Building2}
                iconColor="bg-indigo-100 text-indigo-600"
              />
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <SummaryCard
                title="Physical Cash"
                amount={cashBalance}
                description="Cash currently in hand"
                icon={Banknote}
                iconColor="bg-green-100 text-green-600"
              />
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <SummaryCard
                title="Credit Card Debt"
                amount={totalCreditCardDebt}
                description="Outstanding balance across your cards"
                icon={CreditCard}
                iconColor="bg-red-100 text-red-600"
              />
            </ScrollReveal>
          </section>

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

              <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
                {["All", ...accountTypes.map((item) => item.value)].map(
                  (filter) => (
                    <button
                      type="button"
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
                  recorded financial transactions. Credit card purchases
                  increase outstanding debt, while repayments are recorded as
                  transfers from your regular accounts to your credit card.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </>
      )}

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

      {showTransferModal && (
        <TransferModal
          accounts={accounts}
          onClose={() => setShowTransferModal(false)}
          onTransfer={handleTransfer}
          saving={saving}
          error={modalError}
        />
      )}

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
