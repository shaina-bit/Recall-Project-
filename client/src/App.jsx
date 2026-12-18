import { useCallback, useEffect, useState, useRef } from "react";

import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import ItemModal from "./components/ItemModal.jsx";
import ItemDetailsModal from "./components/ItemDetailsModal.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Library from "./pages/Library.jsx";
import ManageCategories from "./pages/ManageCategories.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

import { useAuth } from "./context/AuthContext";

import {
  getItems,
  getStats,
  createItem,
  updateItem,
  deleteItem,
  toggleFavorite,
} from "./services/api";

function App() {
  const { user, authLoading, isAuthenticated, logout } = useAuth();

  const [authPage, setAuthPage] = useState("login");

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

  // Fetch authenticated user's items
  const fetchItems = useCallback(async () => {
    if (!isAuthenticated) return;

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
        setError("Unable to load your collection. Please try again.");
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, [debouncedSearch, activePage, isAuthenticated]);

  // Fetch authenticated user's statistics
  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      const response = await getStats();
      setStats(response.data.data);
    } catch (err) {
      console.error("Could not load statistics:", err);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;

    setLoading(true);
    fetchItems();
  }, [fetchItems, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;

    fetchStats();
  }, [fetchStats, isAuthenticated]);

  // Search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  const refreshData = async () => {
    await Promise.all([fetchItems(), fetchStats()]);
  };

  // Save item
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

  // Delete item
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

  // Toggle favourite
  const handleFavorite = async (id) => {
    try {
      await toggleFavorite(id);
      await refreshData();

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

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      setItems([]);
      setStats({});
      setSelectedItem(null);
      setIsModalOpen(false);
      setError("");
      setActivePage("Dashboard");
      setSearch("");
      setDebouncedSearch("");
    } catch (err) {
      alert("Unable to log out. Please try again.");
    }
  };

  // Initial authentication check
  if (authLoading) {
    return (
      <div className="auth-loading">
        <h2>Recall.</h2>
        <p>Getting your space ready...</p>
      </div>
    );
  }

  // Login and Signup screens
  if (!isAuthenticated) {
    return authPage === "login" ? (
      <Login onSwitch={() => setAuthPage("signup")} onSuccess={() => {}} />
    ) : (
      <Signup onSwitch={() => setAuthPage("login")} onSuccess={() => {}} />
    );
  }

  // Main application
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        <div className="account-bar">
          <span>Welcome, {user?.name || "there"}</span>
          <button onClick={handleLogout} className="logout-button">
            Log out
          </button>
        </div>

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
