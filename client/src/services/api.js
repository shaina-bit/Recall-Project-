import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export const getItems = (params = {}) => api.get("/items", { params });

export const getItem = (id) => api.get(`/items/${id}`);

export const createItem = (data) => api.post("/items", data);

export const updateItem = (id, data) => api.put(`/items/${id}`, data);

export const deleteItem = (id) => api.delete(`/items/${id}`);

export const toggleFavorite = (id) => api.patch(`/items/${id}/favorite`);

export const getStats = () => api.get("/items/stats");

export default api;
