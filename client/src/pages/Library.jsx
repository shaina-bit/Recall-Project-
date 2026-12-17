import { useState } from "react";
import ItemCard from "../components/ItemCard";

function Library({ items, onEdit, onDelete, onFavorite, isFavorites = false }) {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const visibleItems = items.filter((item) => {
    const categoryMatch = category === "All" || item.category === category;
    const statusMatch = status === "All" || item.status === status;
    return categoryMatch && statusMatch;
  });

  return (
    <section className="page-content">
      <div className="section-heading">
        <div>
          <span className="header-eyebrow">
            {isFavorites ? "THE SPECIAL ONES" : "YOUR COLLECTION"}
          </span>
          <h2>{isFavorites ? "Things you love." : "My Library."}</h2>
          <p>{visibleItems.length} items in this collection</p>
        </div>
      </div>

      <div className="filter-bar">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All categories</option>
          {["Book", "Article", "Music", "Movie", "Podcast", "Video"].map(
            (c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ),
          )}
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All statuses</option>
          {["Want to", "In Progress", "Completed"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {visibleItems.length > 0 ? (
        <div className="items-grid">
          {visibleItems.map((item) => (
            <ItemCard
              key={item._id}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
              onFavorite={onFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>✦</span>
          <h3>Nothing here just yet.</h3>
          <p>Try another filter or add something to your collection.</p>
        </div>
      )}
    </section>
  );
}

export default Library;
