import {
  BookOpen,
  LayoutDashboard,
  Library,
  Heart,
  Tags,
  Sparkles,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Library", icon: Library },
    { name: "Favourites", icon: Heart },
    { name: "Manage Categories", icon: Tags },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <BookOpen size={27} strokeWidth={2.3} />
        <span>
          recall<span className="brand-dot">.</span>
        </span>
      </div>

      <div className="sidebar-intro">
        <span className="sidebar-label">YOUR LITTLE WORLD</span>
        <span className="sidebar-decoration">✳</span>
      </div>

      <nav>
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
              {activePage === item.name && (
                <Sparkles size={13} className="nav-sparkle" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <span className="footer-sparkle">✳</span>
        <p>A little place for everything worth remembering.</p>
        <span className="footer-caption">MADE OF LITTLE THINGS ♡</span>
      </div>
    </aside>
  );
}

export default Sidebar;
