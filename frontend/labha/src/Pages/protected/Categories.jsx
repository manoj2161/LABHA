
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Tags, X, Check, RefreshCw } from "lucide-react";

import api from "../../api/axios.js";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState("expense");
  const [parent, setParent] = useState("");

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [updating, setUpdating] = useState(false);

  // Fetch categories from the backend.
  async function fetchCategories() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/categories");

      setCategories(response.data.categories || []);
    } catch (error) {
      console.error("Fetching categories failed:", error);

      setError("Unable to load categories. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Fetch categories when the page loads.
  useEffect(() => {
    fetchCategories();
  }, []);

  // Main categories matching the selected type.
  const parentCategories = categories.filter(
    (category) => category.type === type,
  );

  // Count main categories and subcategories.
  const totalSubcategories = categories.reduce(
    (total, category) => total + (category.subcategories?.length || 0),
    0,
  );

  // Create a new category or subcategory.
  async function handleCreateCategory(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError("");

      const categoryData = {
        name: name.trim(),
        type,
      };

      if (parent) {
        categoryData.parent = parent;
      }

      await api.post("/categories", categoryData);

      setName("");
      setType("expense");
      setParent("");
      setShowForm(false);

      await fetchCategories();
    } catch (error) {
      console.error("Creating category failed:", error);

      setFormError(
        error.response?.data?.message || "Unable to create category.",
      );
    } finally {
      setSaving(false);
    }
  }

  // Start editing a category name.
  function handleEditStart(category) {
    setEditingId(category._id);
    setEditingName(category.name);
  }

  // Update category name.
  async function handleUpdateCategory(id) {
    if (!editingName.trim()) {
      return;
    }

    try {
      setUpdating(true);

      await api.put(`/categories/${id}`, {
        name: editingName.trim(),
      });

      setEditingId(null);
      setEditingName("");

      await fetchCategories();
    } catch (error) {
      console.error("Updating category failed:", error);

      alert(
        error.response?.data?.message || "Unable to update category.",
      );
    } finally {
      setUpdating(false);
    }
  }

  // Delete a category.
  async function handleDeleteCategory(id, categoryName) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${categoryName}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/categories/${id}`);

      await fetchCategories();
    } catch (error) {
      console.error("Deleting category failed:", error);

      alert(
        error.response?.data?.message || "Unable to delete category.",
      );
    }
  }

  // Display a single category row.
  function renderCategory(category, isSubcategory = false) {
    return (
      <div
        key={category._id}
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-outline-variant last:border-b-0 ${
          isSubcategory ? "bg-surface-container-low" : ""
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center ${
              category.type === "expense"
                ? "bg-error/10 text-error"
                : "bg-primary/10 text-primary"
            }`}
          >
            <Tags size={18} />
          </div>

          <div className="min-w-0">
            {editingId === category._id ? (
              <input
                type="text"
                value={editingName}
                onChange={(event) => setEditingName(event.target.value)}
                className="w-full max-w-xs px-3 py-2 border border-outline rounded-lg bg-surface text-on-surface outline-none focus:border-primary"
                autoFocus
              />
            ) : (
              <p className="font-medium text-on-surface truncate">
                {isSubcategory && (
                  <span className="text-on-surface-variant mr-2">↳</span>
                )}

                {category.name}
              </p>
            )}

            <p className="text-xs text-on-surface-variant mt-1 capitalize">
              {category.type}
              {isSubcategory ? " · Subcategory" : " · Main category"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {editingId === category._id ? (
            <>
              <button
                onClick={() => handleUpdateCategory(category._id)}
                disabled={updating}
                className="p-2 rounded-lg text-primary hover:bg-primary/10 disabled:opacity-50"
                aria-label="Save category"
              >
                <Check size={18} />
              </button>

              <button
                onClick={() => {
                  setEditingId(null);
                  setEditingName("");
                }}
                className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container"
                aria-label="Cancel editing"
              >
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => handleEditStart(category)}
                className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container"
                aria-label="Edit category"
              >
                <Pencil size={16} />
              </button>

              <button
                onClick={() =>
                  handleDeleteCategory(category._id, category.name)
                }
                className="p-2 rounded-lg text-error hover:bg-error/10"
                aria-label="Delete category"
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-on-surface">
            Categories
          </h1>

          <p className="text-sm text-on-surface-variant mt-1">
            Organize your income and expenses.
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setFormError("");
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-medium hover:opacity-90 transition"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}

          {showForm ? "Cancel" : "Add Category"}
        </button>
      </div>

      {/* Category Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <p className="text-sm text-on-surface-variant">
            Main Categories
          </p>

          <p className="text-2xl font-semibold text-on-surface mt-2">
            {categories.length}
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <p className="text-sm text-on-surface-variant">
            Subcategories
          </p>

          <p className="text-2xl font-semibold text-on-surface mt-2">
            {totalSubcategories}
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <p className="text-sm text-on-surface-variant">
            Total Categories
          </p>

          <p className="text-2xl font-semibold text-on-surface mt-2">
            {categories.length + totalSubcategories}
          </p>
        </div>
      </div>

      {/* Create Category Form */}
      {showForm && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-on-surface mb-5">
            Create Category
          </h2>

          <form onSubmit={handleCreateCategory} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Category Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Food, Salary, Travel"
                minLength={2}
                maxLength={50}
                required
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface text-on-surface outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Category Type
              </label>

              <select
                value={type}
                onChange={(event) => {
                  setType(event.target.value);
                  setParent("");
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface text-on-surface outline-none focus:border-primary"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Parent Category
              </label>

              <select
                value={parent}
                onChange={(event) => setParent(event.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-surface text-on-surface outline-none focus:border-primary"
              >
                <option value="">None · Main Category</option>

                {parentCategories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name} · Subcategory
                  </option>
                ))}
              </select>

              <p className="text-xs text-on-surface-variant mt-2">
                Select a parent to create a subcategory. Otherwise, a main category will be created.
              </p>
            </div>

            {formError && (
              <p className="text-sm text-error">{formError}</p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-primary text-on-primary font-medium hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Creating..." : "Create Category"}
            </button>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 p-5 border-b border-outline-variant">
          <div>
            <h2 className="font-semibold text-on-surface">
              Your Categories
            </h2>

            <p className="text-xs text-on-surface-variant mt-1">
              Manage your income and expense categories.
            </p>
          </div>

          <button
            onClick={fetchCategories}
            disabled={loading}
            className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container disabled:opacity-50"
            aria-label="Refresh categories"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-on-surface-variant">
            Loading categories...
          </div>
        ) : error ? (
          <div className="py-12 px-4 text-center">
            <p className="text-sm text-error">{error}</p>

            <button
              onClick={fetchCategories}
              className="mt-3 text-sm font-medium text-primary"
            >
              Try Again
            </button>
          </div>
        ) : categories.length === 0 ? (
          <div className="py-12 px-4 text-center">
            <Tags
              size={32}
              className="mx-auto text-on-surface-variant mb-3"
            />

            <p className="font-medium text-on-surface">
              No categories available
            </p>

            <p className="text-sm text-on-surface-variant mt-2">
              Create your first category to organize your transactions.
            </p>

            <button
              onClick={() => setShowForm(true)}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-medium"
            >
              <Plus size={16} />
              Create Category
            </button>
          </div>
        ) : (
          <div>
            {categories.map((category) => (
              <div key={category._id}>
                {renderCategory(category)}

                {category.subcategories?.map((subcategory) =>
                  renderCategory(subcategory, true),
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
