import ItemCard from "../components/ItemCard";
import { Sparkles, BookOpen, Heart, CheckCircle2 } from "lucide-react";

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
    <section className="page-content scrapbook-dashboard">
      <div className="welcome-section whimsical-welcome">
        <div className="welcome-copy">
          <span className="header-eyebrow">
            A LITTLE CORNER OF YOUR WORLD ✳
          </span>
          <h2>Your mind is full of wonderful things.</h2>
          <p>
            Little discoveries, big ideas, favourite things. Give them all a
            home.
          </p>
          <button className="primary-button" onClick={onAddClick}>
            <Sparkles size={17} />
            Save a memory
          </button>
        </div>

        <div className="welcome-doodle" aria-hidden="true">
          <span className="doodle-star">✳</span>
          <span className="doodle-book">📚</span>
          <span className="doodle-heart">♡</span>
          <span className="doodle-note">♪</span>
          <span className="doodle-sparkle">✦</span>
        </div>
        <span className="welcome-sticker">YOUR SPACE, YOUR RULES!</span>
      </div>

      <div className="stats-grid whimsical-stats">
        <div className="stat-card stat-peach">
          <div className="stat-card-heading">
            <span>Everything saved</span>
            <BookOpen size={21} />
          </div>
          <strong>{stats?.total ?? items.length}</strong>
          <small>Your growing collection ✨</small>
        </div>

        <div className="stat-card stat-lavender">
          <div className="stat-card-heading">
            <span>Completed</span>
            <CheckCircle2 size={21} />
          </div>
          <strong>{stats?.completed ?? 0}</strong>
          <small>Things you've explored</small>
        </div>

        <div className="stat-card stat-pistachio">
          <div className="stat-card-heading">
            <span>Favourites</span>
            <Heart size={21} />
          </div>
          <strong>{stats?.favorites ?? 0}</strong>
          <small>Close to your heart ♡</small>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="header-eyebrow">THE GOOD STUFF ✳</span>
          <h2>Recently remembered</h2>
          <p>A few things from your little collection.</p>
        </div>
      </div>

      {recentItems.length > 0 ? (
        <div className="items-grid">
          {recentItems.map((item, index) => (
            <ItemCard
              key={item._id}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
              onFavorite={onFavorite}
              onView={onView}
              accentIndex={index}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state whimsical-empty">
          <div className="empty-illustration" aria-hidden="true">
            <span>✳</span>
            <span>♡</span>
            <span>✦</span>
          </div>
          <span className="empty-eyebrow">A FRESH LITTLE START</span>
          <h3>Your library is waiting.</h3>
          <p>
            Save your first book, article, song, idea or anything worth
            remembering.
          </p>
          <button className="primary-button" onClick={onAddClick}>
            <Sparkles size={17} />
            Add your first memory
          </button>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
