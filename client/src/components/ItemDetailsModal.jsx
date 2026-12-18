import { X, Heart, Pencil, Trash2, ExternalLink, Star } from "lucide-react";

function ItemDetailsModal({ item, onClose, onEdit, onDelete, onFavorite }) {
  if (!item) return null;

  const handleEdit = () => {
    onClose();
    onEdit(item);
  };

  const handleDelete = () => {
    onClose();
    onDelete(item._id);
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="item-modal details-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <span className="header-eyebrow">YOUR PERSONAL ARCHIVE</span>
            <h2>Your memory.</h2>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close details"
          >
            <X />
          </button>
        </div>

        <div className="details-content">
          <div className="details-category">
            <span className="category-label">{item.category}</span>

            <span
              className={`status status-${(item.status || "Want to")
                .toLowerCase()
                .replaceAll(" ", "-")}`}
            >
              {item.status || "Want to"}
            </span>
          </div>

          <h2 className="details-title">{item.title}</h2>

          {item.creator && <p className="item-creator">by {item.creator}</p>}

          {item.rating && (
            <div
              className="details-rating"
              aria-label={`Rating: ${item.rating} out of 5`}
            >
              {[1, 2, 3, 4, 5].map((number) => (
                <Star
                  key={number}
                  size={18}
                  fill={number <= item.rating ? "currentColor" : "none"}
                />
              ))}
              <span>{item.rating}/5</span>
            </div>
          )}

          {item.description && (
            <div className="details-section">
              <h3>About this memory</h3>
              <p>{item.description}</p>
            </div>
          )}

          {item.review && (
            <div className="details-section details-review">
              <h3>Your personal reflection</h3>
              <p>{item.review}</p>
            </div>
          )}

          {item.tags?.length > 0 && (
            <div className="details-section">
              <h3>Tags</h3>
              <div className="item-tags details-tags">
                {item.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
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

        <div className="modal-actions details-actions">
          <button
            type="button"
            className={`icon-button ${item.isFavorite ? "favorited" : ""}`}
            onClick={() => onFavorite(item._id)}
            aria-label="Toggle favorite"
            title="Toggle favorite"
          >
            <Heart size={19} fill={item.isFavorite ? "currentColor" : "none"} />
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={handleDelete}
          >
            <Trash2 size={16} />
            Delete
          </button>

          <button type="button" className="primary-button" onClick={handleEdit}>
            <Pencil size={16} />
            Edit memory
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailsModal;
