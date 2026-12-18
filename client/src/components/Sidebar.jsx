import { BookOpen, LayoutDashboard, Library, Heart, Tags } from "lucide-react";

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
        <BookOpen size={25} />
        <span>recall.</span>
      </div>

      <p className="sidebar-label">YOUR SPACE</p>

      <nav>
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        A little place for everything worth remembering.
      </div>
    </aside>
  );
}

export default Sidebar;
