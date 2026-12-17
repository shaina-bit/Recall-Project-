import { Heart, Pencil, Trash2, ExternalLink } from "lucide-react";

function ItemCard({ item, onEdit, onDelete, onFavorite }) {
  const categoryIcons = {
    Book: "📚",
    Article: "📰",
    Music: "🎵",
    Movie: "🎬",
    Podcast: "🎙️",
    Video: "▶️",
  };

  return (
    <article className="item-card">
      <div className="item-card-top">
        <span className="category-icon">
          {categoryIcons[item.category] || "📌"}
        </span>

        <button
          className={`icon-button ${item.isFavorite ? "favorited" : ""}`}
          onClick={() => onFavorite(item._id)}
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

      <div className="item-tags">
        {item.tags?.slice(0, 3).map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="item-card-bottom">
        <span
          className={`status status-${item.status.toLowerCase().replaceAll(" ", "-")}`}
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
            >
              <ExternalLink size={16} />
            </a>
          )}

          <button
            className="icon-button"
            onClick={() => onEdit(item)}
            aria-label="Edit item"
          >
            <Pencil size={16} />
          </button>

          <button
            className="icon-button delete-button"
            onClick={() => onDelete(item._id)}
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
