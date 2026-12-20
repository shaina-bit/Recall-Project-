import ItemCard from "../components/ItemCard";
import {
  Sparkles,
  BookOpen,
  Heart,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import useScrollReveal from "../hooks/useScrollReveal";

function Dashboard({
  items,
  stats,
  onEdit,
  onDelete,
  onFavorite,
  onAddClick,
  onView,
}) {
  useScrollReveal();

  const recentItems = items.slice(0, 4);

  const statCards = [
    {
      label: "Everything saved",
      value: stats?.total ?? items.length,
      description: "Your growing collection ✨",
      icon: BookOpen,
      style: "stat-peach",
    },
    {
      label: "Completed",
      value: stats?.completed ?? 0,
      description: "Things you've explored",
      icon: CheckCircle2,
      style: "stat-lavender",
    },
    {
      label: "Favourites",
      value: stats?.favorites ?? 0,
      description: "Close to your heart ♡",
      icon: Heart,
      style: "stat-pistachio",
    },
  ];

  return (
    <section className="page-content scrapbook-dashboard">
      {/* WELCOME BANNER */}
      <div className="welcome-section whimsical-welcome reveal">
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
            <ArrowUpRight size={16} />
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

      {/* STATISTICS */}
      <div className="stats-grid whimsical-stats">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className={`stat-card ${stat.style} reveal reveal-delay-${index + 1}`}
            >
              <div className="stat-card-heading">
                <span>{stat.label}</span>
                <Icon size={22} strokeWidth={2} />
              </div>

              <strong>{stat.value}</strong>

              <small>{stat.description}</small>
            </div>
          );
        })}
      </div>

      {/* RECENT MEMORIES */}
      <div className="section-heading reveal">
        <div>
          <span className="header-eyebrow">THE GOOD STUFF ✳</span>

          <h2>Recently remembered</h2>

          <p>A few things from your little collection.</p>
        </div>

        {recentItems.length > 0 && (
          <span className="recent-count">
            {recentItems.length} RECENT ITEMS
          </span>
        )}
      </div>

      {recentItems.length > 0 ? (
        <div className="items-grid">
          {recentItems.map((item, index) => (
            <div
              key={item._id}
              className={`reveal reveal-delay-${(index % 3) + 1}`}
            >
              <ItemCard
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
                onFavorite={onFavorite}
                onView={onView}
                accentIndex={index}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state whimsical-empty reveal">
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
