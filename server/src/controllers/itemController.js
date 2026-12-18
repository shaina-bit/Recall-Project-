const mongoose = require("mongoose");
const Item = require("../models/Item");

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

const sanitizeItem = (body) => {
  const payload = {};

  for (const field of ITEM_ALLOWED_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      payload[field] = body[field];
    }
  }

  return payload;
};

// GET all items belonging to the authenticated user
exports.getItems = async (req, res, next) => {
  try {
    const { search, category, status, favorite } = req.query;

    const filter = { userId: req.user.id };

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

    res.status(200).json({
      success: true,
      count: items.length,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// GET a single item belonging to the authenticated user
exports.getItemById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// CREATE an item for the authenticated user
exports.createItem = async (req, res, next) => {
  try {
    const payload = sanitizeItem(req.body);

    const item = await Item.create({
      ...payload,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE only the authenticated user's item
exports.updateItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const payload = sanitizeItem(req.body);

    const item = await Item.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      payload,
      {
        new: true,
        runValidators: true,
      },
    );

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

// DELETE only the authenticated user's item
exports.deleteItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

// GET user-specific dashboard statistics
exports.getStats = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const [total, completed, favorites, categories] = await Promise.all([
      Item.countDocuments({ userId }),
      Item.countDocuments({ userId, status: "Completed" }),
      Item.countDocuments({ userId, isFavorite: true }),
      Item.aggregate([
        { $match: { userId } },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: { total, completed, favorites, categories },
    });
  } catch (error) {
    next(error);
  }
};

// TOGGLE favorite only for the authenticated user's item
exports.toggleFavorite = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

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
