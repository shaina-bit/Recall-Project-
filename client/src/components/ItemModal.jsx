import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  title: "",
  category: "Book",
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
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingItem) {
      setForm({
        ...initialForm,
        ...editingItem,
        rating: editingItem.rating ?? "",
        tags: editingItem.tags?.join(", ") || "",
      });
    } else {
      setForm(initialForm);
    }
    setError("");
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      rating: form.rating === "" ? undefined : Number(form.rating),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    delete payload._id;
    delete payload.createdAt;
    delete payload.updatedAt;
    delete payload.__v;

    try {
      setSaving(true);
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save item.");
    } finally {
      setSaving(false);
    }
  };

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
          <button className="icon-button" onClick={onClose}>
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
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {["Book", "Article", "Music", "Movie", "Podcast", "Video"].map(
                  (c) => (
                    <option key={c}>{c}</option>
                  ),
                )}
              </select>
            </label>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                {["Want to", "In Progress", "Completed"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Author / Creator
            <input
              name="creator"
              value={form.creator}
              onChange={handleChange}
              placeholder="Who created it?"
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
