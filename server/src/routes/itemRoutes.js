const express = require("express");
const router = express.Router();

const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getStats,
  toggleFavorite,
} = require("../controllers/itemController");

const validateItem = require("../middleware/validateItem");
const authMiddleware = require("../middleware/authMiddleware");

// Protect every item route.
router.use(authMiddleware);

// GET routes
router.get("/stats", getStats);
router.get("/", getItems);
router.get("/:id", getItemById);

// WRITE routes
router.post("/", validateItem, createItem);
router.put("/:id", validateItem, updateItem);
router.patch("/:id/favorite", toggleFavorite);
router.delete("/:id", deleteItem);

module.exports = router;
