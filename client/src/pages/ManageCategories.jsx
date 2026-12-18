import { useEffect, useState } from "react";
import { Tags, Plus, Pencil, Trash2, X, Check, FolderOpen } from "lucide-react";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/api";

function ManageCategories({ onCategoriesChanged }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getCategories();
      setCategories(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await createCategory({ name });

      setCategoryName("");
      setSuccess("Category created successfully.");

      await fetchCategories();
      await onCategoriesChanged?.();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create category.");
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (category) => {
    setEditingId(category._id);
    setEditingName(category.name);
    setError("");
    setSuccess("");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingName("");
  };

  const handleRename = async (id) => {
    const name = editingName.trim();

    if (!name) {
      setError("Category name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await updateCategory(id, { name });

      setEditingId(null);
      setEditingName("");
      setSuccess("Category renamed successfully.");

      await fetchCategories();
      await onCategoriesChanged?.();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to rename category.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteCategory(category._id);

      setSuccess("Category deleted successfully.");

      await fetchCategories();
      await onCategoriesChanged?.();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete category.");
    }
  };

  return (
    <section className="page-content">
      <div className="section-heading">
        <div>
          <span className="header-eyebrow">MAKE IT YOUR OWN</span>
          <h2>Manage Categories.</h2>
          <p>Organize your memories around the things that matter to you.</p>
        </div>

        <div className="category-total">
          <Tags size={18} />
          <span>{categories.length} categories</span>
        </div>
      </div>

      {/* Create category */}
      <div className="category-create-card">
        <div className="category-create-heading">
          <div className="category-create-icon">
            <Plus size={20} />
          </div>

          <div>
            <h3>Create a new category</h3>
            <p>Add a space for another interest or collection.</p>
          </div>
        </div>

        <form className="category-create-form" onSubmit={handleCreate}>
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="e.g. Research Papers, Travel, Recipes..."
            maxLength={50}
            disabled={saving}
          />

          <button
            type="submit"
            className="primary-button"
            disabled={saving || !categoryName.trim()}
          >
            <Plus size={16} />
            {saving ? "Saving..." : "Add category"}
          </button>
        </form>
      </div>

      {/* Feedback messages */}
      {error && (
        <div className="category-message category-error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="category-message category-success" role="status">
          {success}
        </div>
      )}

      {/* Category list */}
      <div className="category-list-heading">
        <div>
          <span className="header-eyebrow">YOUR ORGANIZATION</span>
          <h3>All categories</h3>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">Loading categories...</div>
      ) : categories.length > 0 ? (
        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category._id}>
              <div className="category-card-icon">
                <FolderOpen size={21} />
              </div>

              <div className="category-card-info">
                {editingId === category._id ? (
                  <input
                    className="category-rename-input"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    maxLength={50}
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleRename(category._id);
                      }

                      if (e.key === "Escape") {
                        cancelEditing();
                      }
                    }}
                  />
                ) : (
                  <h3>{category.name}</h3>
                )}

                <p>
                  {category.itemCount}{" "}
                  {category.itemCount === 1 ? "item" : "items"}
                </p>
              </div>

              <div className="category-card-actions">
                {editingId === category._id ? (
                  <>
                    <button
                      type="button"
                      className="icon-button category-save-button"
                      onClick={() => handleRename(category._id)}
                      disabled={saving}
                      aria-label="Save category name"
                      title="Save"
                    >
                      <Check size={17} />
                    </button>

                    <button
                      type="button"
                      className="icon-button"
                      onClick={cancelEditing}
                      aria-label="Cancel editing"
                      title="Cancel"
                    >
                      <X size={17} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="icon-button"
                      onClick={() => startEditing(category)}
                      aria-label={`Rename ${category.name}`}
                      title="Rename category"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      className="icon-button delete-button"
                      onClick={() => handleDelete(category)}
                      aria-label={`Delete ${category.name}`}
                      title="Delete category"
                    >
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>
            <Tags size={30} />
          </span>
          <h3>No categories yet.</h3>
          <p>Create your first category to organize your memories.</p>
        </div>
      )}
    </section>
  );
}

export default ManageCategories;
