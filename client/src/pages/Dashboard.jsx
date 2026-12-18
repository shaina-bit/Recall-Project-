import ItemCard from "../components/ItemCard";

function Dashboard({
  items,
  stats,
  onEdit,
  onDelete,
  onFavorite,
  onAddClick,
  onView,
}) {
  const recentItems = items.slice(0, 4);

  return (
    <section className="page-content">
      <div className="welcome-section">
        <div>
          <span className="header-eyebrow">A SPACE OF YOUR OWN</span>
          <h2>Your memories, all in one place.</h2>
          <p>Keep close the things that make you think, feel and wonder.</p>
        </div>

        <button className="primary-button" onClick={onAddClick}>
          + Save something
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Everything saved</span>
          <strong>{stats?.total ?? items.length}</strong>
          <small>Your growing collection</small>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <strong>{stats?.completed ?? 0}</strong>
          <small>Things you've explored</small>
        </div>

        <div className="stat-card">
          <span>Favourites</span>
          <strong>{stats?.favorites ?? 0}</strong>
          <small>Close to your heart</small>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="header-eyebrow">YOUR COLLECTION</span>
          <h2>Recently remembered</h2>
        </div>
      </div>

      {recentItems.length > 0 ? (
        <div className="items-grid">
          {recentItems.map((item) => (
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
          <span>✦</span>
          <h3>Your library is waiting.</h3>
          <p>
            Save your first book, article, song or anything worth remembering.
          </p>
          <button className="primary-button" onClick={onAddClick}>
            Add your first memory
          </button>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
