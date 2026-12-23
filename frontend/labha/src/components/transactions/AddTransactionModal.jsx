import { useEffect, useState } from "react";
import { X, TrendingUp, TrendingDown, Plus, CreditCard } from "lucide-react";

import api from "../../api/axios";

export default function AddTransactionModal({ onClose, onAdd }) {
  const today = new Date().toLocaleDateString("en-CA");

  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [account, setAccount] = useState("");
  const [date, setDate] = useState(today);
  const [notes, setNotes] = useState("");

  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Category creation states
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [creatingCategory, setCreatingCategory] = useState(false);

  // Subcategory creation states
  const [showSubcategoryForm, setShowSubcategoryForm] = useState(false);
  const [newSubcategoryName, setNewSubcategoryName] = useState("");
  const [creatingSubcategory, setCreatingSubcategory] = useState(false);

  const isIncome = type === "income";

  // Credit cards can only be used for expenses.
  const availableAccounts = accounts.filter((item) =>
    isIncome ? item.type !== "creditCard" : true,
  );

  const selectedAccount = availableAccounts.find(
    (item) => item._id === account,
  );

  const isCreditCard = selectedAccount?.type === "creditCard";

  const selectedCategory = categories.find((item) => item._id === category);

  // Fetch accounts and categories whenever transaction type changes.
  useEffect(() => {
    let isMounted = true;

    async function fetchFormData() {
      try {
        setLoading(true);
        setError("");

        const [accountResponse, categoryResponse] = await Promise.all([
          api.get("/accounts"),
          api.get("/categories", {
            params: { type },
          }),
        ]);

        if (!isMounted) return;

        const fetchedAccounts = accountResponse.data.accounts || [];
        const fetchedCategories = categoryResponse.data.categories || [];

        const validAccounts = fetchedAccounts.filter((item) =>
          type === "income" ? item.type !== "creditCard" : true,
        );

        setAccounts(fetchedAccounts);
        setCategories(fetchedCategories);

        setAccount(validAccounts[0]?._id || "");
        setCategory(fetchedCategories[0]?._id || "");
        setSubcategory("");
      } catch (err) {
        if (!isMounted) return;

        setAccounts([]);
        setCategories([]);
        setAccount("");
        setCategory("");
        setSubcategory("");

        setError(
          err.response?.data?.message ||
            "Unable to load accounts and categories. Please try again.",
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchFormData();

    return () => {
      isMounted = false;
    };
  }, [type]);

  // Change transaction type.
  function handleTypeChange(newType) {
    if (newType === type) return;

    setType(newType);
    setCategory("");
    setSubcategory("");
    setAccount("");
    setTitle("");
    setError("");

    setShowCategoryForm(false);
    setShowSubcategoryForm(false);
    setNewCategoryName("");
    setNewSubcategoryName("");
  }

  // Create a new category.
  async function handleCreateCategory() {
    const name = newCategoryName.trim();

    if (name.length < 2) {
      setError("Category name must contain at least 2 characters.");
      return;
    }

    try {
      setCreatingCategory(true);
      setError("");

      const createResponse = await api.post("/categories", {
        name,
        type,
      });

      const createdCategory = createResponse.data.category;

      const response = await api.get("/categories", {
        params: { type },
      });

      const updatedCategories = response.data.categories || [];

      setCategories(updatedCategories);

      const newCategory = updatedCategories.find(
        (item) =>
          item._id === createdCategory?._id ||
          item.name.toLowerCase() === name.toLowerCase(),
      );

      if (newCategory) {
        setCategory(newCategory._id);
        setSubcategory("");
      }

      setNewCategoryName("");
      setShowCategoryForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create category. Please try again.",
      );
    } finally {
      setCreatingCategory(false);
    }
  }

  // Create a new subcategory.
  async function handleCreateSubcategory() {
    const name = newSubcategoryName.trim();

    if (name.length < 2) {
      setError("Subcategory name must contain at least 2 characters.");
      return;
    }

    if (!category) {
      setError("Please select a parent category first.");
      return;
    }

    try {
      setCreatingSubcategory(true);
      setError("");

      const createResponse = await api.post("/categories", {
        name,
        type,
        parent: category,
      });

      const createdSubcategory = createResponse.data.category;

      const response = await api.get("/categories", {
        params: { type },
      });

      const updatedCategories = response.data.categories || [];

      setCategories(updatedCategories);

      const updatedParent = updatedCategories.find(
        (item) => item._id === category,
      );

      const newSubcategory = updatedParent?.subcategories?.find(
        (item) =>
          item._id === createdSubcategory?._id ||
          item.name.toLowerCase() === name.toLowerCase(),
      );

      if (newSubcategory) {
        setSubcategory(newSubcategory._id);
      }

      setNewSubcategoryName("");
      setShowSubcategoryForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create subcategory. Please try again.",
      );
    } finally {
      setCreatingSubcategory(false);
    }
  }

  // Submit transaction.
  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a transaction title.");
      return;
    }

    if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!account) {
      setError("Please select an account.");
      return;
    }

    const validAccount = availableAccounts.find((item) => item._id === account);

    if (!validAccount) {
      setError(
        isIncome
          ? "Please select a valid deposit account. Credit cards cannot receive income."
          : "Please select a valid account.",
      );
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await api.post("/transactions", {
        type,
        amount: Number(amount),
        account,
        category,
        subcategory: subcategory || null,
        description: `${title.trim()}${
          notes.trim() ? ` - ${notes.trim()}` : ""
        }`,
        date,
      });

      onAdd(response.data.transaction);
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create transaction. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-text outline-none transition focus:border-primary";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto scrollbar-hide rounded-2xl border border-line bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <h2 className="text-xl font-bold text-text">
              {isIncome ? "Add Income" : "Add Expense"}
            </h2>

            <p className="mt-1 text-sm text-muted">
              {isIncome
                ? "Record money received into your accounts."
                : "Record money spent from your accounts."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close transaction modal"
            className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          {/* Transaction Type */}
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-background p-1.5">
            <button
              type="button"
              onClick={() => handleTypeChange("expense")}
              className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                !isIncome
                  ? "bg-red-500 text-white shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              <TrendingDown size={17} />
              Expense
            </button>

            <button
              type="button"
              onClick={() => handleTypeChange("income")}
              className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                isIncome
                  ? "bg-green-600 text-white shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              <TrendingUp size={17} />
              Income
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <p className="text-sm text-muted">
              Loading accounts and categories...
            </p>
          )}

          {/* Error */}
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Amount */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Income Amount" : "Expense Amount"}
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">
                ₹
              </span>

              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className={`${inputClass} pl-9 text-lg font-semibold`}
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Income Source" : "Expense Name"}
            </label>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                isIncome ? "e.g. Monthly salary" : "e.g. Grocery shopping"
              }
              className={inputClass}
            />
          </div>

          {/* Category */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-medium text-text">
                {isIncome ? "Income Category" : "Expense Category"}
              </label>

              <button
                type="button"
                onClick={() => {
                  setShowCategoryForm(!showCategoryForm);
                  setShowSubcategoryForm(false);
                  setError("");
                }}
                className="flex items-center gap-1 text-xs font-semibold text-primary transition hover:opacity-80"
              >
                <Plus size={14} />
                Add Category
              </button>
            </div>

            <select
              required
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubcategory("");
                setShowSubcategoryForm(false);
              }}
              disabled={loading}
              className={`${inputClass} ${
                loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              }`}
            >
              <option value="">
                {loading
                  ? "Loading Categories..."
                  : categories.length === 0
                    ? "No Categories Available"
                    : "Select Category"}
              </option>

              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>

            {/* Create Category */}
            {showCategoryForm && (
              <div className="mt-3 space-y-3 rounded-xl border border-line bg-background p-3">
                <label className="block text-sm font-medium text-text">
                  New {isIncome ? "Income" : "Expense"} Category
                </label>

                <input
                  type="text"
                  minLength="2"
                  maxLength="50"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="e.g. Food, Salary, Transport"
                  className={inputClass}
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCategoryForm(false);
                      setNewCategoryName("");
                    }}
                    className="flex-1 rounded-lg border border-line px-3 py-2 text-sm font-medium text-text hover:bg-card"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleCreateCategory}
                    disabled={creatingCategory}
                    className="flex-1 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {creatingCategory ? "Creating..." : "Save Category"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Subcategory */}
          {selectedCategory && (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="block text-sm font-medium text-text">
                  Subcategory (Optional)
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setShowSubcategoryForm(!showSubcategoryForm);
                    setShowCategoryForm(false);
                    setError("");
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-primary transition hover:opacity-80"
                >
                  <Plus size={14} />
                  Add Subcategory
                </button>
              </div>

              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="">No Subcategory</option>

                {selectedCategory.subcategories?.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>

              {/* Create Subcategory */}
              {showSubcategoryForm && (
                <div className="mt-3 space-y-3 rounded-xl border border-line bg-background p-3">
                  <label className="block text-sm font-medium text-text">
                    New Subcategory under {selectedCategory.name}
                  </label>

                  <input
                    type="text"
                    minLength="2"
                    maxLength="50"
                    value={newSubcategoryName}
                    onChange={(e) => setNewSubcategoryName(e.target.value)}
                    placeholder="e.g. Groceries, Vegetables"
                    className={inputClass}
                  />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowSubcategoryForm(false);
                        setNewSubcategoryName("");
                      }}
                      className="flex-1 rounded-lg border border-line px-3 py-2 text-sm font-medium text-text hover:bg-card"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={handleCreateSubcategory}
                      disabled={creatingSubcategory}
                      className="flex-1 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      {creatingSubcategory ? "Creating..." : "Save Subcategory"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Account */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Deposit Into Account" : "Paid From Account"}
            </label>

            <select
              required
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              disabled={loading || availableAccounts.length === 0}
              className={`${inputClass} ${
                loading || availableAccounts.length === 0
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer"
              }`}
            >
              <option value="">
                {loading
                  ? "Loading Accounts..."
                  : availableAccounts.length === 0
                    ? "No Accounts Available"
                    : "Select Account"}
              </option>

              {availableAccounts.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                  {item.type === "creditCard" ? " (Credit Card)" : ""}
                </option>
              ))}
            </select>

            {/* Credit Card Information */}
            {!isIncome && isCreditCard && (
              <div className="mt-3 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-blue-800">
                <CreditCard size={20} className="mt-0.5 shrink-0" />

                <div>
                  <p className="text-sm font-semibold">Credit Card Expense</p>

                  <p className="mt-1 text-xs leading-relaxed">
                    This purchase will increase your credit card outstanding
                    balance. It will not reduce your bank account balance.
                    Record your card bill payment separately as a transfer from
                    your bank account to this credit card.
                  </p>
                </div>
              </div>
            )}

            {/* General Credit Card Information */}
            {!isIncome &&
              !isCreditCard &&
              accounts.some((item) => item.type === "creditCard") && (
                <p className="mt-2 text-xs text-muted">
                  You can also select a credit card to record a card purchase.
                  Card payments should be recorded as transfers.
                </p>
              )}

            {isIncome &&
              accounts.some((item) => item.type === "creditCard") && (
                <p className="mt-2 text-xs text-muted">
                  Credit cards cannot be selected for income transactions.
                </p>
              )}
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              {isIncome ? "Received Date" : "Expense Date"}
            </label>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Notes */}
          <div>
            <label className="mb-2 block text-sm font-medium text-text">
              Notes (Optional)
            </label>

            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isIncome
                  ? "Add details about this income..."
                  : "Add details about this expense..."
              }
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-text transition hover:bg-background"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                loading ||
                saving ||
                creatingCategory ||
                creatingSubcategory ||
                availableAccounts.length === 0 ||
                !category
              }
              className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                isIncome
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {saving ? "Saving..." : isIncome ? "Add Income" : "Add Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
