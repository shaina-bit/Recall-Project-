import { useEffect, useState } from "react";
import { X, Sparkles, BookOpen, Heart } from "lucide-react";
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

  useEffect(() => {
    if (!isOpen) return;

    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        setCategories(
          Array.isArray(response.data.data) ? response.data.data : [],
        );
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Unable to load categories. Please try again.");
      }
    };

    fetchCategories();
  }, [isOpen]);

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

  const availableCategories = [
    ...DEFAULT_CATEGORIES.map((name) => ({
      _id: `default-${name}`,
      name,
    })),
    ...categories.filter(
      (category) =>
        !DEFAULT_CATEGORIES.some(
          (name) => name.toLowerCase() === category.name.toLowerCase(),
        ),
    ),
  ];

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

  return (
    <div className="modal-overlay memory-form-overlay" onMouseDown={onClose}>
      <div
        className="item-modal scrapbook-item-modal"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-form-title"
      >
        <div className="memory-form-topline">
          <span>RECALL · YOUR PERSONAL ARCHIVE</span>
          <span className="memory-form-sparkle">
            <Sparkles size={17} />
          </span>
        </div>

        <div className="memory-form-heading">
          <div>
            <span className="memory-form-eyebrow">
              {editingItem ? "A LITTLE UPDATE" : "A NEW MEMORY"}
            </span>

            <h2 id="memory-form-title">
              {editingItem
                ? "Give this memory a little love."
                : "Save something meaningful."}
            </h2>

            <p>
              {editingItem
                ? "Some details are worth revisiting."
                : "A book, an idea, a song, a moment — keep it here."}
            </p>
          </div>

          <button
            type="button"
            className="memory-form-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={21} />
          </button>
        </div>

        <div className="memory-form-divider">
          <span />
          <BookOpen size={17} />
          <span />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="memory-form-section">
            <div className="memory-form-section-heading">
              <span className="memory-form-number">01</span>
              <div>
                <h3>The basics</h3>
                <p>What are we remembering?</p>
              </div>
            </div>

            <label className="memory-field">
              Title <span className="required-mark">*</span>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                maxLength={200}
                placeholder="What would you like to remember?"
              />
            </label>

            <div className="form-row memory-form-row">
              <label className="memory-field">
                Category <span className="required-mark">*</span>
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

              <label className="memory-field">
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  {["Want to", "In Progress", "Completed"].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {useCustomCategory && (
              <label className="memory-field custom-category-field">
                Your category <span className="required-mark">*</span>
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
          </div>

          <div className="memory-form-section">
            <div className="memory-form-section-heading">
              <span className="memory-form-number">02</span>
              <div>
                <h3>A little context</h3>
                <p>Where did it come from?</p>
              </div>
            </div>

            <label className="memory-field">
              Author / Creator
              <input
                name="creator"
                value={form.creator}
                onChange={handleChange}
                placeholder="Who created it? (Optional)"
              />
            </label>

            <label className="memory-field">
              Link
              <input
                name="url"
                type="url"
                value={form.url}
                onChange={handleChange}
                placeholder="https://..."
              />
            </label>

            <label className="memory-field">
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="A little context about this memory..."
              />
            </label>
          </div>

          <div className="memory-form-section">
            <div className="memory-form-section-heading">
              <span className="memory-form-number">03</span>
              <div>
                <h3>Your thoughts</h3>
                <p>Make this memory yours.</p>
              </div>
            </div>

            <div className="form-row memory-form-row">
              <label className="memory-field">
                Rating (1–5)
                <select
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                >
                  <option value="">Not rated</option>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} / 5
                    </option>
                  ))}
                </select>
              </label>

              <label className="memory-field">
                Tags
                <input
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="Fiction, Ideas..."
                />
              </label>
            </div>

            <label className="memory-field">
              Personal reflection / Review
              <textarea
                name="review"
                value={form.review}
                onChange={handleChange}
                rows={4}
                placeholder="What did you think or feel about it?"
              />
            </label>
          </div>

          {error && (
            <p className="form-error memory-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="memory-form-footer">
            <span className="memory-form-note">
              <Heart size={14} />
              Keep the things that matter.
            </span>

            <div className="modal-actions memory-form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={onClose}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button memory-submit-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingItem
                    ? "Save changes"
                    : "Add to Recall"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ItemModal;
