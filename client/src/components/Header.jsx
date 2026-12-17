import { Search, Plus } from "lucide-react";

function Header({ onAddClick, search, setSearch }) {
  return (
    <header className="top-header">
      <div>
        <span className="header-eyebrow">YOUR PERSONAL ARCHIVE</span>
        <h1>Make room for what matters.</h1>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search your collection..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="primary-button" onClick={onAddClick}>
          <Plus size={18} />
          Add new
        </button>
      </div>
    </header>
  );
}

export default Header;
