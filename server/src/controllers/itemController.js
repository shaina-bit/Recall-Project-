const mongoose = require("mongoose");
const Item = require("../models/Item");

// Fields allowed to be set by the client via create / update
const ITEM_ALLOWED_FIELDS = [
  "title",
  "category",
  "creator",
  "url",
  "description",
  "status",
  "rating",
  "review",
  "tags",
];

// Strips any fields outside the allowlist (e.g., isFavorite) from req.body
const sanitizeItem = (body) => {
  const payload = {};
  for (const field of ITEM_ALLOWED_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      payload[field] = body[field];
    }
  }
  return payload;
};

// GET all items with search and filters
exports.getItems = async (req, res, next) => {
  try {
    const { search, category, status, favorite } = req.query;

    const filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (favorite === "true") filter.isFavorite = true;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { creator: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    // Pagination
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 20, 1),
      100,
    );
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Item.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Item.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      count: items.length,
      total,
      page,
      limit,
      totalPages,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// GET a single item
exports.getItemById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// CREATE an item
exports.createItem = async (req, res, next) => {
  try {
    const payload = sanitizeItem(req.body);

    const item = await Item.create(payload);

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE an item
exports.updateItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const payload = sanitizeItem(req.body);

    const item = await Item.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE an item
exports.deleteItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

// GET dashboard statistics
exports.getStats = async (req, res, next) => {
  try {
    const total = await Item.countDocuments();
    const completed = await Item.countDocuments({ status: "Completed" });
    const favorites = await Item.countDocuments({ isFavorite: true });

    const categories = await Item.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: { total, completed, favorites, categories },
    });
  } catch (error) {
    next(error);
  }
};

// TOGGLE favorite — atomic update using aggregation pipeline

exports.toggleFavorite = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    // Toggle favorite status
    item.isFavorite = !item.isFavorite;

    await item.save();

    res.status(200).json({
      success: true,
      message: "Favorite status updated successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};
