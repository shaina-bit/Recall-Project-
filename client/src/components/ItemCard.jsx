import { Heart, Pencil, Trash2, ExternalLink, Star } from "lucide-react";

function ItemCard({ item, onEdit, onDelete, onFavorite, onView }) {
  const categoryIcons = {
    Book: "📚",
    Article: "📰",
    Music: "🎵",
    Movie: "🎬",
    Podcast: "🎙️",
    Video: "▶️",
  };

  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onView?.(item);
    }
  };

  const stopCardClick = (callback) => (e) => {
    e.stopPropagation();
    callback?.();
  };

  return (
    <article
      className="item-card"
      onClick={() => onView?.(item)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={`View details for ${item.title}`}
    >
      <div className="item-card-top">
        <span className="category-icon">
          {categoryIcons[item.category] || "📌"}
        </span>

        <button
          type="button"
          className={`icon-button ${item.isFavorite ? "favorited" : ""}`}
          onClick={stopCardClick(() => onFavorite(item._id))}
          aria-label="Toggle favorite"
        >
          <Heart size={18} fill={item.isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <span className="category-label">{item.category}</span>

      <h3>{item.title}</h3>

      {item.creator && <p className="item-creator">by {item.creator}</p>}

      <p className="item-description">
        {item.description || "A little something worth remembering."}
      </p>

      {/* Rating */}
      {item.rating != null && (
        <div
          className="item-rating"
          aria-label={`Rated ${item.rating} out of 5`}
        >
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((number) => (
              <Star
                key={number}
                size={14}
                fill={number <= item.rating ? "currentColor" : "none"}
              />
            ))}
          </div>

          <span>{item.rating}/5</span>
        </div>
      )}

      <div className="item-tags">
        {item.tags?.slice(0, 3).map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="item-card-bottom">
        <span
          className={`status status-${item.status
            .toLowerCase()
            .replaceAll(" ", "-")}`}
        >
          {item.status}
        </span>

        <div className="item-actions">
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="icon-button"
              aria-label="Open link"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
            </a>
          )}

          <button
            type="button"
            className="icon-button"
            onClick={stopCardClick(() => onEdit(item))}
            aria-label="Edit item"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            className="icon-button delete-button"
            onClick={stopCardClick(() => onDelete(item._id))}
            aria-label="Delete item"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ItemCard;
