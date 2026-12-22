import {
  Heart,
  Pencil,
  Trash2,
  ExternalLink,
  Star,
  ArrowUpRight,
} from "lucide-react";

function ItemCard({ item, onEdit, onDelete, onFavorite, onView }) {
  const categoryIcons = {
    Book: "📚",
    Article: "📰",
    Music: "🎵",
    Movie: "🎬",
    Podcast: "🎙️",
    Video: "▶️",
  };

  const categoryTones = {
    Book: "memory-peach",
    Article: "memory-lavender",
    Music: "memory-yellow",
    Movie: "memory-pistachio",
    Podcast: "memory-blue",
    Video: "memory-pink",
  };

  const category = item.category || "Memory";
  const status = item.status || "Want to";
  const statusClass = status.toLowerCase().replaceAll(" ", "-");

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
      className={`item-card memory-card ${categoryTones[category] || "memory-default"}`}
      onClick={() => onView?.(item)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={`View details for ${item.title}`}
    >
      <div className="memory-card-top">
        <div className="memory-category-icon">
          {categoryIcons[category] || "📌"}
        </div>

        <button
          type="button"
          className={`icon-button favorite-button ${item.isFavorite ? "favorited" : ""}`}
          onClick={stopCardClick(() => onFavorite?.(item._id))}
          aria-label={
            item.isFavorite ? "Remove from favourites" : "Add to favourites"
          }
          title={item.isFavorite ? "Remove favourite" : "Add favourite"}
        >
          <Heart size={19} fill={item.isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="memory-card-content">
        <span className="category-label">{category}</span>

        <h3>{item.title}</h3>

        {item.creator && <p className="item-creator">by {item.creator}</p>}

        <p className="item-description">
          {item.description || "A little something worth remembering."}
        </p>
      </div>

      {item.rating != null && (
        <div
          className="item-rating memory-rating"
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

      {item.tags?.length > 0 && (
        <div className="item-tags memory-tags">
          {item.tags.slice(0, 3).map((tag, index) => (
            <span key={`${tag}-${index}`} className="tag">
              #{tag}
            </span>
          ))}

          {item.tags.length > 3 && (
            <span className="tag tag-more">+{item.tags.length - 3}</span>
          )}
        </div>
      )}

      <div className="memory-card-bottom">
        <span className={`status status-${statusClass}`}>
          <span className="status-dot" />
          {status}
        </span>

        <div className="item-actions memory-actions">
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="icon-button"
              aria-label="Open external link"
              title="Open link"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
            </a>
          )}

          <button
            type="button"
            className="icon-button"
            onClick={stopCardClick(() => onEdit?.(item))}
            aria-label="Edit item"
            title="Edit memory"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            className="icon-button delete-button"
            onClick={stopCardClick(() => onDelete?.(item._id))}
            aria-label="Delete item"
            title="Delete memory"
          >
            <Trash2 size={16} />
          </button>

          <span className="memory-open-icon" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}

export default ItemCard;
