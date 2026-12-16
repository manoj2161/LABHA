
import { useMemo, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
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
} from 'lucide-react'

import ScrollReveal from '../../components/common/ScrollReveal.jsx'

// Demo records
const initialRecords = [
  {
    id: 1,
    person: 'Rahul',
    type: 'Lent',
    amount: 2000,
    repaid: 500,
    date: '2026-12-05',
    dueDate: '2026-12-25',
    note: 'Personal loan',
  },
  {
    id: 2,
    person: 'Amit',
    type: 'Lent',
    amount: 1500,
    repaid: 0,
    date: '2026-12-10',
    dueDate: '2026-12-20',
    note: 'Emergency help',
  },
  {
    id: 3,
    person: 'Rahul',
    type: 'Borrowed',
    amount: 1000,
    repaid: 300,
    date: '2026-12-08',
    dueDate: '2026-12-30',
    note: 'Borrowed for expenses',
  },
  {
    id: 4,
    person: 'Priya',
    type: 'Borrowed',
    amount: 800,
    repaid: 0,
    date: '2026-12-12',
    dueDate: '2026-12-22',
    note: 'Shared purchase',
  },
  {
    id: 5,
    person: 'Amit',
    type: 'Expense',
    amount: 250,
    repaid: 0,
    date: '2026-12-13',
    dueDate: '',
    note: 'Paid for lunch',
  },
]

// Demo repayment history
const initialRepayments = [
  {
    id: 1,
    recordId: 1,
    person: 'Rahul',
    type: 'Received',
    amount: 500,
    date: '2026-12-08',
  },
  {
    id: 2,
    recordId: 3,
    person: 'Rahul',
    type: 'Paid',
    amount: 300,
    date: '2026-12-11',
  },
]

// Format currency
function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

// Format date
function formatDate(date) {
  if (!date) return 'Not specified'

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Calculate outstanding amount
function getOutstanding(record) {
  return Math.max(record.amount - record.repaid, 0)
}

// Get record status
function getStatus(record) {
  const outstanding = getOutstanding(record)

  if (outstanding === 0) return 'Completed'
  if (record.repaid > 0) return 'Partially Paid'

  return 'Pending'
}

// Summary card
function SummaryCard({ title, amount, description, icon: Icon, color }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">{title}</p>

        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-on-surface mt-4">
        {formatCurrency(amount)}
      </h3>

      <p className="text-xs text-on-surface-variant mt-2">
        {description}
      </p>
    </div>
  )
}

// Record status badge
function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-orange-50 text-orange-600',
    'Partially Paid': 'bg-blue-50 text-blue-600',
    Completed: 'bg-green-50 text-green-600',
  }

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status]}`}>
      {status}
    </span>
  )
}

// Individual lending / borrowing record
function RecordCard({ record, onRepay }) {
  const outstanding = getOutstanding(record)
  const status = getStatus(record)
  const isLent = record.type === 'Lent'

  return (
    <div className="border border-outline-variant rounded-xl p-4 hover:shadow-sm transition">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
              isLent
                ? 'bg-green-100 text-green-600'
                : 'bg-orange-100 text-orange-600'
            }`}
          >
            {isLent ? (
              <ArrowUpRight size={19} />
            ) : (
              <ArrowDownLeft size={19} />
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-on-surface">
              {record.person}
            </h3>

            <p className="text-xs text-on-surface-variant mt-1">
              {isLent ? 'Money lent' : 'Money borrowed'} · {formatDate(record.date)}
            </p>
          </div>
        </div>

        <StatusBadge status={status} />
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
            {isLent ? 'Received back' : 'Repaid'}
          </p>

          <p className="text-sm font-semibold text-green-600 mt-1">
            {formatCurrency(record.repaid)}
          </p>
        </div>

        <div>
          <p className="text-xs text-on-surface-variant">Outstanding</p>

          <p className="text-sm font-semibold text-on-surface mt-1">
            {formatCurrency(outstanding)}
          </p>
        </div>
      </div>

      {record.note && (
        <p className="text-xs text-on-surface-variant mt-4">
          Note: {record.note}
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
            {isLent ? 'Record Received' : 'Record Repayment'}
          </button>
        )}
      </div>
    </div>
  )
}

// Add new lending, borrowing, or expense record
function AddRecordModal({ onClose, onSave }) {
  const [person, setPerson] = useState('')
  const [type, setType] = useState('Lent')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [dueDate, setDueDate] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!person.trim()) {
      setError("Please enter a person's name.")
      return
    }

    if (!amount || Number(amount) <= 0) {
      setError('Please enter a valid amount.')
      return
    }

    if (type !== 'Expense' && dueDate && dueDate < date) {
      setError('Expected return date cannot be before the record date.')
      return
    }

    onSave({
      person: person.trim(),
      type,
      amount: Number(amount),
      repaid: 0,
      date,
      dueDate: type === 'Expense' ? '' : dueDate,
      note: note.trim(),
    })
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
              Record money lent, borrowed, or paid for someone.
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

            <div className="grid grid-cols-3 gap-2">
              {['Lent', 'Borrowed', 'Expense'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setType(item)}
                  className={`py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition ${
                    type === item
                      ? 'border-primary bg-primary-container text-primary'
                      : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {item === 'Expense' ? 'Non-recoverable' : item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Person's Name
            </label>

            <input
              type="text"
              value={person}
              onChange={(event) => setPerson(event.target.value)}
              placeholder="Enter person's name"
              required
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
            />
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

          <div className={`grid gap-4 ${type === 'Expense' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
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

            {type !== 'Expense' && (
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">
                  Expected Return Date
                  <span className="text-on-surface-variant font-normal">
                    {' '}(Optional)
                  </span>
                </label>

                <input
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Note <span className="font-normal text-on-surface-variant">(Optional)</span>
            </label>

            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Add a reason or description..."
              rows="3"
              className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-on-surface outline-none focus:border-primary resize-none"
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
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Record a partial or full repayment
function RepaymentModal({ record, onClose, onSave }) {
  const outstanding = getOutstanding(record)
  const isLent = record.type === 'Lent'

  const [amount, setAmount] = useState(String(outstanding))
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const repaymentAmount = Number(amount)

    if (!repaymentAmount || repaymentAmount <= 0) {
      setError('Please enter a valid repayment amount.')
      return
    }

    if (repaymentAmount > outstanding) {
      setError(`Amount cannot exceed ${formatCurrency(outstanding)}.`)
      return
    }

    onSave({
      recordId: record.id,
      person: record.person,
      type: isLent ? 'Received' : 'Paid',
      amount: repaymentAmount,
      date,
      note: note.trim(),
    })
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
              {isLent ? 'Record Money Received' : 'Record Repayment'}
            </h2>

            <p className="text-sm text-on-surface-variant mt-1">
              {record.person} · Outstanding {formatCurrency(outstanding)}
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
              Note <span className="font-normal text-on-surface-variant">(Optional)</span>
            </label>

            <input
              type="text"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Add a note..."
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
              Save Repayment
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Person summary card
function PersonCard({ person, records, onViewHistory }) {
  const lent = records
    .filter((record) => record.type === 'Lent')
    .reduce((total, record) => total + getOutstanding(record), 0)

  const borrowed = records
    .filter((record) => record.type === 'Borrowed')
    .reduce((total, record) => total + getOutstanding(record), 0)

  const recordCount = records.length

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center font-semibold">
          {person.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-on-surface">
            {person}
          </h3>

          <p className="text-xs text-on-surface-variant mt-1">
            {recordCount} record{recordCount !== 1 ? 's' : ''}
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
  )
}

// Main Settlements page
export default function Settlements() {
  const [records, setRecords] = useState(initialRecords)
  const [repayments, setRepayments] = useState(initialRepayments)

  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [selectedPerson, setSelectedPerson] = useState('')

  // Calculate lending and borrowing totals
  const lendingRecords = records.filter((record) => record.type === 'Lent')
  const borrowingRecords = records.filter((record) => record.type === 'Borrowed')

  const totalLent = lendingRecords.reduce(
    (total, record) => total + record.amount,
    0,
  )

  const totalBorrowed = borrowingRecords.reduce(
    (total, record) => total + record.amount,
    0,
  )

  const outstandingReceivable = lendingRecords.reduce(
    (total, record) => total + getOutstanding(record),
    0,
  )

  const outstandingPayable = borrowingRecords.reduce(
    (total, record) => total + getOutstanding(record),
    0,
  )

  const totalRepaid = repayments.reduce(
    (total, repayment) => total + repayment.amount,
    0,
  )

  // Person-wise records
  const people = useMemo(() => {
    return [...new Set(records.map((record) => record.person))]
      .sort((a, b) => a.localeCompare(b))
  }, [records])

  // Search and filter records
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch = record.person
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesFilter =
        activeFilter === 'All' ||
        record.type === activeFilter

      return matchesSearch && matchesFilter
    })
  }, [records, search, activeFilter])

  // Add a new record
  function handleAddRecord(recordData) {
    setRecords((currentRecords) => [
      {
        ...recordData,
        id: Date.now(),
      },
      ...currentRecords,
    ])

    setShowAddModal(false)
  }

  // Save repayment and update the original record
  function handleSaveRepayment(repaymentData) {
    setRepayments((currentRepayments) => [
      {
        ...repaymentData,
        id: Date.now(),
      },
      ...currentRepayments,
    ])

    setRecords((currentRecords) =>
      currentRecords.map((record) =>
        record.id === repaymentData.recordId
          ? {
              ...record,
              repaid: record.repaid + repaymentData.amount,
            }
          : record,
      ),
    )

    setSelectedRecord(null)
  }

  // Show person-wise history
  const personHistory = selectedPerson
    ? records.filter((record) => record.person === selectedPerson)
    : []

  const personRepayments = selectedPerson
    ? repayments.filter((repayment) => repayment.person === selectedPerson)
    : []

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
              <h2 className="text-lg font-semibold text-on-surface">
                People
              </h2>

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
                  (record) => record.person === person,
                )

                return (
                  <ScrollReveal
                    key={person}
                    delay={Math.min(index * 80, 320)}
                  >
                    <PersonCard
                      person={person}
                      records={personRecords}
                      onViewHistory={setSelectedPerson}
                    />
                  </ScrollReveal>
                )
              })}
            </div>
          ) : (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center">
              <Users size={28} className="mx-auto text-on-surface-variant" />

              <p className="text-sm font-medium text-on-surface mt-3">
                No people added yet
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
                View and manage all your outstanding records.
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
            {['All', 'Lent', 'Borrowed', 'Expense'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  activeFilter === filter
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {filter === 'Expense' ? 'Non-recoverable' : filter}
              </button>
            ))}
          </div>

          {filteredRecords.length > 0 ? (
            <div className="space-y-4">
              {filteredRecords.map((record, index) => (
                <ScrollReveal
                  key={record.id}
                  delay={Math.min(index * 60, 300)}
                >
                  {record.type === 'Expense' ? (
                    <div className="border border-outline-variant rounded-xl p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center">
                            <CircleDollarSign size={19} />
                          </div>

                          <div>
                            <h3 className="text-sm font-semibold text-on-surface">
                              {record.person}
                            </h3>

                            <p className="text-xs text-on-surface-variant mt-1">
                              Non-recoverable payment · {formatDate(record.date)}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm font-semibold text-on-surface">
                          {formatCurrency(record.amount)}
                        </p>
                      </div>

                      {record.note && (
                        <p className="text-xs text-on-surface-variant mt-3">
                          Note: {record.note}
                        </p>
                      )}

                      <p className="text-xs text-on-surface-variant mt-3">
                        Recorded as an expense, not as money owed to you.
                      </p>
                    </div>
                  ) : (
                    <RecordCard
                      record={record}
                      onRepay={setSelectedRecord}
                    />
                  )}
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <HandCoins size={28} className="mx-auto text-on-surface-variant" />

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
              {repayments.slice(0, 5).map((repayment) => (
                <div
                  key={repayment.id}
                  className="flex items-center justify-between gap-3 border-b border-outline-variant last:border-0 pb-4 last:pb-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
                        repayment.type === 'Received'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-orange-100 text-orange-600'
                      }`}
                    >
                      {repayment.type === 'Received' ? (
                        <ArrowDownLeft size={18} />
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-on-surface truncate">
                        {repayment.person}
                      </p>

                      <p className="text-xs text-on-surface-variant mt-1">
                        {repayment.type} · {formatDate(repayment.date)}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`text-sm font-semibold whitespace-nowrap ${
                      repayment.type === 'Received'
                        ? 'text-green-600'
                        : 'text-orange-600'
                    }`}
                  >
                    {repayment.type === 'Received' ? '+' : '-'}
                    {formatCurrency(repayment.amount)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-on-surface-variant text-center py-6">
              No settlements recorded yet.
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
          onClose={() => setShowAddModal(false)}
          onSave={handleAddRecord}
        />
      )}

      {/* Repayment modal */}
      {selectedRecord && (
        <RepaymentModal
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
          onSave={handleSaveRepayment}
        />
      )}

      {/* Person history modal */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedPerson('')}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-semibold text-on-surface">
                  {selectedPerson}'s History
                </h2>

                <p className="text-sm text-on-surface-variant mt-1">
                  All records and repayments
                </p>
              </div>

              <button
                onClick={() => setSelectedPerson('')}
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
                  key={record.id}
                  className="border border-outline-variant rounded-lg p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-on-surface">
                        {record.type === 'Expense'
                          ? 'Non-recoverable payment'
                          : `Money ${record.type.toLowerCase()}`}
                      </p>

                      <p className="text-xs text-on-surface-variant mt-1">
                        {formatDate(record.date)}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-on-surface">
                      {formatCurrency(record.amount)}
                    </p>
                  </div>

                  {record.type !== 'Expense' && (
                    <div className="flex justify-between text-xs text-on-surface-variant mt-3">
                      <span>Outstanding</span>
                      <span className="font-medium text-on-surface">
                        {formatCurrency(getOutstanding(record))}
                      </span>
                    </div>
                  )}

                  {record.note && (
                    <p className="text-xs text-on-surface-variant mt-2">
                      {record.note}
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
                    key={repayment.id}
                    className="flex items-center justify-between gap-3 border border-outline-variant rounded-lg p-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-on-surface">
                        {repayment.type}
                      </p>

                      <p className="text-xs text-on-surface-variant mt-1">
                        {formatDate(repayment.date)}
                      </p>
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
  )
}
