import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { getCategories } from "../services/api";

const DEFAULT_CATEGORIES = [
  "Book",
  "Article",
  "Music",
  "Movie",
  "Podcast",
  "Video",
];

const initialForm = {
  title: "",
  category: "",
  customCategory: "",
  creator: "",
  url: "",
  description: "",
  status: "Want to",
  rating: "",
  review: "",
  tags: "",
};

function ItemModal({ isOpen, onClose, onSave, editingItem }) {
  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [useCustomCategory, setUseCustomCategory] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch managed categories whenever the modal opens.
  useEffect(() => {
    if (!isOpen) return;

    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        const categoryData = response.data.data;

        setCategories(Array.isArray(categoryData) ? categoryData : []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Unable to load categories. Please try again.");
      }
    };

    fetchCategories();
  }, [isOpen]);

  // Populate the form when adding or editing an item.
  useEffect(() => {
    if (!isOpen) return;

    if (editingItem) {
      setUseCustomCategory(false);

      setForm({
        ...initialForm,
        ...editingItem,
        category: editingItem.category || "",
        customCategory: "",
        rating: editingItem.rating ?? "",
        tags: editingItem.tags?.join(", ") || "",
      });
    } else {
      setForm(initialForm);
      setUseCustomCategory(false);
    }

    setError("");
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    const custom = selectedCategory === "Custom";

    setUseCustomCategory(custom);

    setForm({
      ...form,
      category: custom ? "" : selectedCategory,
      customCategory: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const finalCategory = useCustomCategory
      ? form.customCategory.trim()
      : form.category;

    if (!finalCategory) {
      setError("Please select or enter a category.");
      return;
    }

    if (finalCategory.length > 50) {
      setError("Category cannot exceed 50 characters.");
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      category: finalCategory,
      creator: form.creator.trim(),
      rating: form.rating === "" ? undefined : Number(form.rating),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    delete payload.customCategory;
    delete payload._id;
    delete payload.createdAt;
    delete payload.updatedAt;
    delete payload.__v;

    try {
      setSaving(true);
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.details?.join(", ") ||
          err.response?.data?.message ||
          "Unable to save item.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Always show default categories, then merge user-created categories.
  const availableCategories = [
    ...DEFAULT_CATEGORIES.map((name) => ({
      _id: `default-${name}`,
      name,
    })),

    ...categories.filter(
      (category) =>
        !DEFAULT_CATEGORIES.some(
          (defaultName) =>
            defaultName.toLowerCase() === category.name.toLowerCase(),
        ),
    ),
  ];

  // Preserve a category when editing an existing memory.
  if (
    form.category &&
    !availableCategories.some(
      (category) => category.name.toLowerCase() === form.category.toLowerCase(),
    )
  ) {
    availableCategories.push({
      _id: `existing-${form.category}`,
      name: form.category,
    });
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="item-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <span className="header-eyebrow">YOUR PERSONAL ARCHIVE</span>
            <h2>
              {editingItem ? "Edit your memory" : "Save something meaningful"}
            </h2>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              maxLength={200}
              placeholder="What would you like to remember?"
            />
          </label>

          <div className="form-row">
            <label>
              Category *
              <select
                value={useCustomCategory ? "Custom" : form.category}
                onChange={handleCategoryChange}
                required={!useCustomCategory}
              >
                <option value="" disabled>
                  Select a category
                </option>

                {availableCategories.map((category) => (
                  <option key={category._id} value={category.name}>
                    {category.name}
                  </option>
                ))}

                <option value="Custom">+ Create your own</option>
              </select>
            </label>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                {["Want to", "In Progress", "Completed"].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {useCustomCategory && (
            <label>
              Your category *
              <input
                name="customCategory"
                value={form.customCategory}
                onChange={handleChange}
                maxLength={50}
                placeholder="e.g. Research Papers, Recipes, Travel..."
                required
              />
            </label>
          )}

          <label>
            Author / Creator
            <input
              name="creator"
              value={form.creator}
              onChange={handleChange}
              placeholder="Who created it? (Optional)"
            />
          </label>

          <label>
            Link
            <input
              name="url"
              type="url"
              value={form.url}
              onChange={handleChange}
              placeholder="https://..."
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={2}
              placeholder="A little context..."
            />
          </label>

          <div className="form-row">
            <label>
              Rating (1–5)
              <select name="rating" value={form.rating} onChange={handleChange}>
                <option value="">Not rated</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} / 5
                  </option>
                ))}
              </select>
            </label>

            <label>
              Tags
              <input
                name="tags"
                value={form.tags}
                onChange={handleChange}
                placeholder="Fiction, Ideas..."
              />
            </label>
          </div>

          <label>
            Personal reflection / Review
            <textarea
              name="review"
              value={form.review}
              onChange={handleChange}
              rows={3}
              placeholder="What did you think or feel about it?"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button" disabled={saving}>
              {saving
                ? "Saving..."
                : editingItem
                  ? "Save changes"
                  : "Add to Recall"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ItemModal;
