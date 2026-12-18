import { useCallback, useEffect, useState, useRef } from "react";

import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import ItemModal from "./components/ItemModal.jsx";
import ItemDetailsModal from "./components/ItemDetailsModal.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Library from "./pages/Library.jsx";
import ManageCategories from "./pages/ManageCategories.jsx";

import {
  getItems,
  getStats,
  createItem,
  updateItem,
  deleteItem,
  toggleFavorite,
} from "./services/api";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const requestId = useRef(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchItems = useCallback(async () => {
    const currentRequest = ++requestId.current;

    try {
      const params = { search: debouncedSearch };

      if (activePage === "Favourites") {
        params.favorite = true;
      }

      const response = await getItems(params);

      if (currentRequest !== requestId.current) return;

      setItems(response.data.data);
      setError("");
    } catch (err) {
      if (currentRequest === requestId.current) {
        setError(
          "Unable to load your collection. Check your backend connection.",
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, [debouncedSearch, activePage]);

  const fetchStats = async () => {
    try {
      const response = await getStats();
      setStats(response.data.data);
    } catch (err) {
      console.error("Could not load statistics:", err);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchItems();
  }, [fetchItems]);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  const refreshData = async () => {
    await Promise.all([fetchItems(), fetchStats()]);
  };

  const handleSave = async (data) => {
    if (editingItem) {
      await updateItem(editingItem._id, data);
    } else {
      await createItem(data);
    }

    await refreshData();
    setEditingItem(null);
  };

  const handleEdit = (item) => {
    setSelectedItem(null);
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleView = (item) => {
    setSelectedItem(item);
  };

  const closeDetails = () => {
    setSelectedItem(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await deleteItem(id);
      await refreshData();
    } catch (err) {
      alert("Unable to delete item. Please try again.");
    }
  };

  const handleFavorite = async (id) => {
    try {
      await toggleFavorite(id);
      await refreshData();

      // Keep the details view's favourite state in sync.
      setSelectedItem((current) =>
        current?._id === id
          ? { ...current, isFavorite: !current.isFavorite }
          : current,
      );
    } catch (err) {
      alert("Unable to update favourite.");
    }
  };

  const openAddModal = () => {
    setSelectedItem(null);
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        {activePage !== "Manage Categories" && (
          <Header
            onAddClick={openAddModal}
            search={search}
            setSearch={setSearch}
          />
        )}

        {error && <p className="page-error">{error}</p>}

        {activePage === "Manage Categories" ? (
          <ManageCategories onCategoriesChanged={refreshData} />
        ) : loading ? (
          <div className="empty-state">Loading your collection...</div>
        ) : activePage === "Dashboard" ? (
          <Dashboard
            items={items}
            stats={stats}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onFavorite={handleFavorite}
            onAddClick={openAddModal}
            onView={handleView}
          />
        ) : (
          <Library
            items={items}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onFavorite={handleFavorite}
            onView={handleView}
            isFavorites={activePage === "Favourites"}
          />
        )}
      </main>

      <ItemModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        editingItem={editingItem}
      />

      <ItemDetailsModal
        item={selectedItem}
        onClose={closeDetails}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onFavorite={handleFavorite}
      />
    </div>
  );
}

export default App;
