import { useState, useMemo, useEffect } from "react";
import { FolderOpen, SlidersHorizontal, ArrowDownUp } from "lucide-react";
import ItemCard from "../components/ItemCard";
import { getCategories } from "../services/api";

function Library({
  items,
  onEdit,
  onDelete,
  onFavorite,
  onView,
  isFavorites = false,
}) {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("recent");
  const [categories, setCategories] = useState([]);

  // Fetch all categories, including renamed and empty categories.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();

        const categoryData = response.data.data;

        setCategories(
          Array.isArray(categoryData)
            ? categoryData
            : Array.isArray(categoryData.categories)
              ? categoryData.categories
              : [],
        );
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Filter and sort items.
  const visibleItems = useMemo(() => {
    const filtered = items.filter((item) => {
      const categoryMatch = category === "All" || item.category === category;

      const statusMatch = status === "All" || item.status === status;

      return categoryMatch && statusMatch;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);

        case "rating":
          if (a.rating == null && b.rating == null) return 0;
          if (a.rating == null) return 1;
          if (b.rating == null) return -1;
          return b.rating - a.rating;

        case "recent":
        default:
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
    });
  }, [items, category, status, sortBy]);

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
  };

  return (
    <section className="page-content">
      <div className="section-heading">
        <div>
          <span className="header-eyebrow">
            {isFavorites ? "THE SPECIAL ONES" : "YOUR COLLECTION"}
          </span>

          <h2>{isFavorites ? "Things you love." : "My Library."}</h2>

          <p>
            {visibleItems.length} {visibleItems.length === 1 ? "item" : "items"}{" "}
            in this collection
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-label">
          <SlidersHorizontal size={16} />
          <span>Filter by</span>
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All categories</option>

          {categories.map((c) => (
            <option key={c._id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All statuses</option>

          {["Want to", "In Progress", "Completed"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="filter-label sort-label">
          <ArrowDownUp size={16} />
          <span>Sort by</span>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort items"
        >
          <option value="recent">Recently added</option>
          <option value="oldest">Oldest first</option>
          <option value="rating">Highest rated</option>
        </select>

        {(category !== "All" || status !== "All") && (
          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear filters
          </button>
        )}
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
              onView={onView}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>
            <FolderOpen size={30} />
          </span>

          <h3>
            {items.length === 0
              ? "Your collection is waiting."
              : "Nothing found here just yet."}
          </h3>

          <p>
            {items.length === 0
              ? "Start saving the things you want to remember."
              : "Try changing your filters to find what you're looking for."}
          </p>

          {items.length > 0 && (
            <button
              type="button"
              className="secondary-button"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default Library;
