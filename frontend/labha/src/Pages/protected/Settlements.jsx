import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  HandCoins,
  History,
  Plus,
  Search,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";

import api from "../../api/axios.js";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Format currency
function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

// Format date
function formatDate(date) {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Get outstanding amount
function getOutstanding(record) {
  return Math.max(Number(record.amount) - Number(record.paidAmount || 0), 0);
}

// Get status
function getStatus(record) {
  const outstanding = getOutstanding(record);

  if (outstanding === 0) return "Completed";
  if (record.paidAmount > 0) return "Partially Paid";

  return "Pending";
}

// Summary card
function SummaryCard({ title, amount, description, icon: Icon, color }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">{title}</p>

        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}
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

// Status badge
function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-orange-50 text-orange-600",
    "Partially Paid": "bg-blue-50 text-blue-600",
    Completed: "bg-green-50 text-green-600",
  };

  return (
    <span
      className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// Record card
function RecordCard({ record, onRepay }) {
  const outstanding = getOutstanding(record);
  const isLent = record.type === "lent";

  return (
    <div className="border border-outline-variant rounded-xl p-4 hover:shadow-sm transition">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
              isLent
                ? "bg-green-100 text-green-600"
                : "bg-orange-100 text-orange-600"
            }`}
          >
            {isLent ? <ArrowUpRight size={19} /> : <ArrowDownLeft size={19} />}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-on-surface">
              {record.person?.name || "Unknown person"}
            </h3>

            <p className="text-xs text-on-surface-variant mt-1">
              {isLent ? "Money lent" : "Money borrowed"} ·{" "}
              {formatDate(record.date)}
            </p>

            <p className="text-xs text-on-surface-variant mt-1">
              Account: {record.account?.name || "Unknown account"}
            </p>
          </div>
        </div>

        <StatusBadge status={getStatus(record)} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5">
        <div>
          <p className="text-xs text-on-surface-variant">Original amount</p>
          <p className="text-sm font-semibold text-on-surface mt-1">
            {formatCurrency(record.amount)}
          </p>
        </div>

        <div>
          <p className="text-xs text-on-surface-variant">
            {isLent ? "Received back" : "Repaid"}
          </p>
          <p className="text-sm font-semibold text-green-600 mt-1">
            {formatCurrency(record.paidAmount)}
          </p>
        </div>

        <div>
          <p className="text-xs text-on-surface-variant">Outstanding</p>
          <p className="text-sm font-semibold text-on-surface mt-1">
            {formatCurrency(outstanding)}
          </p>
        </div>
      </div>

      {record.description && (
        <p className="text-xs text-on-surface-variant mt-4">
          Note: {record.description}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-outline-variant mt-4 pt-4">
        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
          <CalendarDays size={14} />
          <span>Expected: {formatDate(record.dueDate)}</span>
        </div>

        {outstanding > 0 && (
          <button
            onClick={() => onRepay(record)}
            className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-on-primary text-xs font-medium hover:opacity-90 transition"
          >
            <HandCoins size={15} />
            {isLent ? "Record Received" : "Record Repayment"}
          </button>
        )}
      </div>
    </div>
  );
}

// Add settlement record
function AddRecordModal({ people, accounts, onClose, onSave }) {
  const [personId, setPersonId] = useState("");
  const [newPersonName, setNewPersonName] = useState("");
  const [type, setType] = useState("lent");
  const [amount, setAmount] = useState("");
  const [account, setAccount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!account) {
      setError("Please select an account.");
      return;
    }

    if (dueDate && dueDate < date) {
      setError("Expected return date cannot be before the record date.");
      return;
    }

    if (!personId && newPersonName.trim().length < 2) {
      setError("Select a person or enter a new name.");
      return;
    }

    setSaving(true);

    try {
      let selectedPersonId = personId;

      // Create a new person when their name is entered
      if (!selectedPersonId) {
        const personResponse = await api.post("/people", {
          name: newPersonName.trim(),
        });

        selectedPersonId = personResponse.data.person._id;
      }

      await api.post("/settlements", {
        person: selectedPersonId,
        type,
        amount: Number(amount),
        account,
        description: description.trim(),
        date,
        dueDate: dueDate || null,
      });

      onSave();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to save the settlement record.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-on-surface">
              Add a Record
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Record money lent or borrowed.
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
              Record Type
            </label>

            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "lent", label: "Lent" },
                { value: "borrowed", label: "Borrowed" },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setType(item.value)}
                  className={`py-2.5 rounded-lg border text-sm font-medium transition ${
                    type === item.value
                      ? "border-primary bg-primary-container text-primary"
                      : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Existing Person
            </label>

            <select
              value={personId}
              onChange={(event) => {
                setPersonId(event.target.value);
                setNewPersonName("");
              }}
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select a person (optional)</option>
              {people.map((person) => (
                <option key={person._id} value={person._id}>
                  {person.name}
                </option>
              ))}
            </select>
          </div>

          {!personId && (
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Or Add New Person
              </label>

              <input
                type="text"
                value={newPersonName}
                onChange={(event) => setNewPersonName(event.target.value)}
                placeholder="Enter person's name"
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Account
            </label>

            <select
              value={account}
              onChange={(event) => setAccount(event.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select account</option>
              {accounts.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} ({item.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Amount
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
                className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Expected Return
              </label>

              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Description (Optional)
            </label>

            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Add a reason or description..."
              rows="3"
              maxLength="200"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary resize-none"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Record repayment
function RepaymentModal({ record, accounts, onClose, onSave }) {
  const outstanding = getOutstanding(record);
  const isLent = record.type === "lent";

  const [amount, setAmount] = useState(String(outstanding));
  const [account, setAccount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const repaymentAmount = Number(amount);

    if (!repaymentAmount || repaymentAmount <= 0) {
      setError("Please enter a valid repayment amount.");
      return;
    }

    if (repaymentAmount > outstanding) {
      setError(`Amount cannot exceed ${formatCurrency(outstanding)}.`);
      return;
    }

    if (!account) {
      setError("Please select an account.");
      return;
    }

    setSaving(true);

    try {
      await api.post("/repayments", {
        settlement: record._id,
        amount: repaymentAmount,
        account,
        date,
        description: description.trim(),
      });

      onSave();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to record the repayment.",
      );
    } finally {
      setSaving(false);
    }
  }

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
              {isLent ? "Record Money Received" : "Record Repayment"}
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              {record.person?.name} · Outstanding {formatCurrency(outstanding)}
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
              Amount
            </label>

            <input
              type="number"
              min="0.01"
              max={outstanding}
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />

            <p className="text-xs text-on-surface-variant mt-2">
              Maximum amount: {formatCurrency(outstanding)}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Account
            </label>

            <select
              value={account}
              onChange={(event) => setAccount(event.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface outline-none focus:border-primary"
            >
              <option value="">Select account</option>
              {accounts.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} ({item.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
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
              maxLength="200"
              placeholder="Add a note..."
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Repayment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Person summary card
function PersonCard({ person, records, onViewHistory }) {
  const lent = records
    .filter((record) => record.type === "lent")
    .reduce((total, record) => total + getOutstanding(record), 0);

  const borrowed = records
    .filter((record) => record.type === "borrowed")
    .reduce((total, record) => total + getOutstanding(record), 0);

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center font-semibold">
          {person.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-on-surface">
            {person.name}
          </h3>

          <p className="text-xs text-on-surface-variant mt-1">
            {records.length} record{records.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-5">
        <div>
          <p className="text-xs text-on-surface-variant">They owe you</p>
          <p className="text-sm font-semibold text-green-600 mt-1">
            {formatCurrency(lent)}
          </p>
        </div>

        <div>
          <p className="text-xs text-on-surface-variant">You owe them</p>
          <p className="text-sm font-semibold text-orange-600 mt-1">
            {formatCurrency(borrowed)}
          </p>
        </div>
      </div>

      <button
        onClick={() => onViewHistory(person)}
        className="w-full mt-5 pt-4 border-t border-outline-variant flex items-center justify-between text-sm text-primary font-medium hover:opacity-75 transition"
      >
        View history
        <History size={16} />
      </button>
    </div>
  );
}

// Main Settlements page
export default function Settlements() {
  const [records, setRecords] = useState([]);
  const [repayments, setRepayments] = useState([]);
  const [people, setPeople] = useState([]);
  const [accounts, setAccounts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedPerson, setSelectedPerson] = useState(null);

  // Fetch real data from backend
  async function fetchData() {
    setLoading(true);
    setError("");

    try {
      const [
        settlementResponse,
        repaymentResponse,
        peopleResponse,
        accountResponse,
      ] = await Promise.all([
        api.get("/settlements"),
        api.get("/repayments"),
        api.get("/people"),
        api.get("/accounts"),
      ]);

      setRecords(settlementResponse.data.settlements || []);
      setRepayments(repaymentResponse.data.repayments || []);
      setPeople(peopleResponse.data.people || []);
      setAccounts(accountResponse.data.accounts || []);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to load settlement data.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  // Summary calculations
  const lendingRecords = records.filter((record) => record.type === "lent");
  const borrowingRecords = records.filter(
    (record) => record.type === "borrowed",
  );

  const totalLent = lendingRecords.reduce(
    (total, record) => total + Number(record.amount),
    0,
  );

  const totalBorrowed = borrowingRecords.reduce(
    (total, record) => total + Number(record.amount),
    0,
  );

  const outstandingReceivable = lendingRecords.reduce(
    (total, record) => total + getOutstanding(record),
    0,
  );

  const outstandingPayable = borrowingRecords.reduce(
    (total, record) => total + getOutstanding(record),
    0,
  );

  const totalRepaid = repayments.reduce(
    (total, repayment) => total + Number(repayment.amount),
    0,
  );

  // Search and filter
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const personName = record.person?.name || "";

      const matchesSearch = personName
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || record.type === activeFilter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [records, search, activeFilter]);

  // Get records for selected person
  const personHistory = selectedPerson
    ? records.filter((record) => record.person?._id === selectedPerson._id)
    : [];

  // Get repayments linked to the selected person's records
  const personSettlementIds = personHistory.map((record) => record._id);

  const personRepayments = selectedPerson
    ? repayments.filter((repayment) =>
        personSettlementIds.includes(repayment.settlement?._id),
      )
    : [];

  // Refresh after adding a settlement
  async function handleAddRecord() {
    setShowAddModal(false);
    await fetchData();
  }

  // Refresh after repayment
  async function handleSaveRepayment() {
    setSelectedRecord(null);
    await fetchData();
  }

  if (loading) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-on-surface-variant mt-4">
          Loading settlements...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center">
        <p className="text-sm text-red-500">{error}</p>
        <button
          onClick={fetchData}
          className="mt-4 px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">
              People & Settlements
            </h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Keep track of money lent, borrowed, and repaid.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition active:scale-95"
          >
            <Plus size={17} />
            Add Record
          </button>
        </div>
      </ScrollReveal>

      {/* Summary cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <ScrollReveal delay={100}>
          <SummaryCard
            title="Money Lent"
            amount={totalLent}
            description="Total money given to others"
            icon={TrendingUp}
            color="bg-green-100 text-green-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <SummaryCard
            title="Money Borrowed"
            amount={totalBorrowed}
            description="Total money received from others"
            icon={TrendingDown}
            color="bg-orange-100 text-orange-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <SummaryCard
            title="To Receive"
            amount={outstandingReceivable}
            description="Outstanding money owed to you"
            icon={ArrowDownLeft}
            color="bg-blue-100 text-blue-600"
          />
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <SummaryCard
            title="To Pay"
            amount={outstandingPayable}
            description="Outstanding money you owe"
            icon={Wallet}
            color="bg-purple-100 text-purple-600"
          />
        </ScrollReveal>
      </section>

      {/* Settlement overview */}
      <ScrollReveal delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                <ArrowDownLeft size={20} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-on-surface">
                  Expected to receive
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  Money people still owe you
                </p>
              </div>
            </div>

            <p className="text-2xl font-semibold text-green-600 mt-5">
              {formatCurrency(outstandingReceivable)}
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                <ArrowUpRight size={20} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-on-surface">
                  Pending payments
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  Money you still need to return
                </p>
              </div>
            </div>

            <p className="text-2xl font-semibold text-orange-600 mt-5">
              {formatCurrency(outstandingPayable)}
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* People section */}
      <ScrollReveal delay={100}>
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-on-surface">People</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Your person-wise financial overview
              </p>
            </div>

            <span className="text-xs text-on-surface-variant">
              {people.length} people
            </span>
          </div>

          {people.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {people.map((person, index) => {
                const personRecords = records.filter(
                  (record) => record.person?._id === person._id,
                );

                return (
                  <ScrollReveal
                    key={person._id}
                    delay={Math.min(index * 80, 320)}
                  >
                    <PersonCard
                      person={person}
                      records={personRecords}
                      onViewHistory={setSelectedPerson}
                    />
                  </ScrollReveal>
                );
              })}
            </div>
          ) : (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center">
              <Users size={28} className="mx-auto text-on-surface-variant" />
              <p className="text-sm font-medium text-on-surface mt-3">
                No people added yet
              </p>
              <p className="text-sm text-on-surface-variant mt-1">
                Add a record to create your first person.
              </p>
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* Records section */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-on-surface">
                Lending & Borrowing Records
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                View all your lending and borrowing records.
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
                placeholder="Search by person's name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
            {["All", "Lent", "Borrowed"].map((filter) => (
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

          {filteredRecords.length > 0 ? (
            <div className="space-y-4">
              {filteredRecords.map((record, index) => (
                <ScrollReveal
                  key={record._id}
                  delay={Math.min(index * 60, 300)}
                >
                  <RecordCard record={record} onRepay={setSelectedRecord} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <HandCoins
                size={28}
                className="mx-auto text-on-surface-variant"
              />
              <h3 className="text-base font-semibold text-on-surface mt-3">
                No records found
              </h3>
              <p className="text-sm text-on-surface-variant mt-1">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* Recent repayment history */}
      <ScrollReveal delay={150}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-on-surface">
                Recent Settlements
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Your latest repayment activity
              </p>
            </div>

            <div className="w-10 h-10 rounded-lg bg-primary-container text-primary flex items-center justify-center">
              <History size={20} />
            </div>
          </div>

          {repayments.length > 0 ? (
            <div className="space-y-4">
              {repayments.slice(0, 5).map((repayment) => {
                const settlement = records.find(
                  (record) => record._id === repayment.settlement?._id,
                );

                const isReceived = settlement?.type === "lent";

                return (
                  <div
                    key={repayment._id}
                    className="flex items-center justify-between gap-3 border-b border-outline-variant last:border-0 pb-4 last:pb-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
                          isReceived
                            ? "bg-green-100 text-green-600"
                            : "bg-orange-100 text-orange-600"
                        }`}
                      >
                        {isReceived ? (
                          <ArrowDownLeft size={18} />
                        ) : (
                          <ArrowUpRight size={18} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-medium text-on-surface truncate">
                          {settlement?.person?.name || "Settlement"}
                        </p>

                        <p className="text-xs text-on-surface-variant mt-1">
                          {isReceived ? "Received" : "Paid"} ·{" "}
                          {formatDate(repayment.date)}
                        </p>

                        <p className="text-xs text-on-surface-variant mt-1">
                          Account: {repayment.account?.name || "Unknown"}
                        </p>
                      </div>
                    </div>

                    <p
                      className={`text-sm font-semibold whitespace-nowrap ${
                        isReceived ? "text-green-600" : "text-orange-600"
                      }`}
                    >
                      {isReceived ? "+" : "-"}
                      {formatCurrency(repayment.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-on-surface-variant text-center py-6">
              No repayments recorded yet.
            </p>
          )}

          <div className="flex items-center justify-between border-t border-outline-variant mt-5 pt-4">
            <p className="text-sm text-on-surface-variant">
              Total repayments recorded
            </p>

            <p className="text-sm font-semibold text-on-surface">
              {formatCurrency(totalRepaid)}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Add record modal */}
      {showAddModal && (
        <AddRecordModal
          people={people}
          accounts={accounts}
          onClose={() => setShowAddModal(false)}
          onSave={handleAddRecord}
        />
      )}

      {/* Repayment modal */}
      {selectedRecord && (
        <RepaymentModal
          record={selectedRecord}
          accounts={accounts}
          onClose={() => setSelectedRecord(null)}
          onSave={handleSaveRepayment}
        />
      )}

      {/* Person history modal */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-semibold text-on-surface">
                  {selectedPerson.name}'s History
                </h2>

                <p className="text-sm text-on-surface-variant mt-1">
                  All records and repayments
                </p>
              </div>

              <button
                onClick={() => setSelectedPerson(null)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="text-sm font-semibold text-on-surface mb-3">
              Records
            </h3>

            <div className="space-y-3">
              {personHistory.map((record) => (
                <div
                  key={record._id}
                  className="border border-outline-variant rounded-lg p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-on-surface">
                        Money {record.type}
                      </p>

                      <p className="text-xs text-on-surface-variant mt-1">
                        {formatDate(record.date)}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-on-surface">
                      {formatCurrency(record.amount)}
                    </p>
                  </div>

                  <div className="flex justify-between text-xs text-on-surface-variant mt-3">
                    <span>Outstanding</span>
                    <span className="font-medium text-on-surface">
                      {formatCurrency(getOutstanding(record))}
                    </span>
                  </div>

                  {record.description && (
                    <p className="text-xs text-on-surface-variant mt-2">
                      {record.description}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <h3 className="text-sm font-semibold text-on-surface mt-6 mb-3">
              Repayment History
            </h3>

            {personRepayments.length > 0 ? (
              <div className="space-y-3">
                {personRepayments.map((repayment) => (
                  <div
                    key={repayment._id}
                    className="flex items-center justify-between gap-3 border border-outline-variant rounded-lg p-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-on-surface">
                        {records.find(
                          (record) => record._id === repayment.settlement?._id,
                        )?.type === "lent"
                          ? "Received"
                          : "Paid"}
                      </p>

                      <p className="text-xs text-on-surface-variant mt-1">
                        {formatDate(repayment.date)}
                      </p>

                      <p className="text-xs text-on-surface-variant mt-1">
                        {repayment.account?.name || "Unknown account"}
                      </p>

                      {repayment.description && (
                        <p className="text-xs text-on-surface-variant mt-1">
                          {repayment.description}
                        </p>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-on-surface">
                      {formatCurrency(repayment.amount)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">
                No repayments recorded.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
