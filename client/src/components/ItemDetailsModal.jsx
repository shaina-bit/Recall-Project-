import {
  X,
  Heart,
  Pencil,
  Trash2,
  ExternalLink,
  Star,
  Sparkles,
} from "lucide-react";

function ItemDetailsModal({ item, onClose, onEdit, onDelete, onFavorite }) {
  if (!item) return null;

  const categoryIcons = {
    Book: "📚",
    Article: "📰",
    Music: "🎵",
    Movie: "🎬",
    Podcast: "🎙️",
    Video: "▶️",
  };

  const handleEdit = () => {
    onClose();
    onEdit(item);
  };

  const handleDelete = () => {
    onClose();
    onDelete(item._id);
  };

  const status = item.status || "Want to";
  const statusClass = status.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="modal-overlay details-overlay" onMouseDown={onClose}>
      <div
        className="item-modal details-modal scrapbook-details"
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="details-topbar">
          <div className="details-brand">
            <span className="details-brand-star">✳</span>
            <span>FROM YOUR COLLECTION</span>
          </div>

          <button
            type="button"
            className="icon-button details-close"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={19} />
          </button>
        </div>

        <div className="details-hero">
          <div className="details-hero-icon">
            {categoryIcons[item.category] || "📌"}
          </div>

          <span className="details-category-label">{item.category}</span>

          <span className={`status details-status status-${statusClass}`}>
            <span className="status-dot" />
            {status}
          </span>

          <span className="details-decoration">✦</span>
        </div>

        <div className="details-main">
          <span className="details-eyebrow">
            A LITTLE SOMETHING WORTH REMEMBERING
          </span>

          <h2 className="details-title" id="details-title">
            {item.title}
          </h2>

          {item.creator && <p className="details-creator">by {item.creator}</p>}

          {item.rating != null && (
            <div className="details-rating-card">
              <div className="details-rating-heading">
                <Sparkles size={16} />
                <span>YOUR RATING</span>
              </div>

              <div className="details-rating">
                {[1, 2, 3, 4, 5].map((number) => (
                  <Star
                    key={number}
                    size={21}
                    fill={number <= item.rating ? "currentColor" : "none"}
                  />
                ))}
                <span>{item.rating}/5</span>
              </div>
            </div>
          )}

          {item.description && (
            <section className="details-section">
              <span className="details-section-label">THE STORY</span>
              <h3>About this memory</h3>
              <p>{item.description}</p>
            </section>
          )}

          {item.review && (
            <section className="details-section details-review">
              <div className="details-review-heading">
                <span className="details-section-label">
                  A NOTE TO YOURSELF
                </span>
                <span className="details-review-decoration">♡</span>
              </div>

              <h3>Your personal reflection</h3>
              <p>{item.review}</p>
            </section>
          )}

          {item.tags?.length > 0 && (
            <section className="details-section">
              <span className="details-section-label">FILED UNDER</span>
              <h3>Little labels</h3>

              <div className="item-tags details-tags">
                {item.tags.map((tag, index) => (
                  <span key={`${tag}-${index}`} className="tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="details-link"
            >
              <ExternalLink size={16} />
              Visit original source
            </a>
          )}
        </div>

        <div className="details-footer">
          <button
            type="button"
            className={`details-favorite ${item.isFavorite ? "favorited" : ""}`}
            onClick={() => onFavorite(item._id)}
            aria-label={
              item.isFavorite ? "Remove from favourites" : "Add to favourites"
            }
          >
            <Heart size={19} fill={item.isFavorite ? "currentColor" : "none"} />
          </button>

          <div className="details-footer-actions">
            <button
              type="button"
              className="secondary-button details-delete"
              onClick={handleDelete}
            >
              <Trash2 size={16} />
              Delete
            </button>

            <button
              type="button"
              className="primary-button details-edit"
              onClick={handleEdit}
            >
              <Pencil size={16} />
              Edit memory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailsModal;
