import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Authentication APIs
export const registerUser = (data) => api.post("/auth/register", data);

export const loginUser = (data) => api.post("/auth/login", data);

export const logoutUser = () => api.post("/auth/logout");

export const getCurrentUser = () => api.get("/auth/me");

// Item APIs
export const getItems = (params = {}) => api.get("/items", { params });

export const getItem = (id) => api.get(`/items/${id}`);

export const createItem = (data) => api.post("/items", data);

export const updateItem = (id, data) => api.put(`/items/${id}`, data);

export const deleteItem = (id) => api.delete(`/items/${id}`);

export const toggleFavorite = (id) => api.patch(`/items/${id}/favorite`);

export const getStats = () => api.get("/items/stats");

// Category APIs
export const getCategories = () => api.get("/categories");

export const createCategory = (data) => api.post("/categories", data);

export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);

export const deleteCategory = (id) => api.delete(`/categories/${id}`);

export default api;
