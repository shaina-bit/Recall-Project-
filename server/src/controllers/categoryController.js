const mongoose = require("mongoose");
const Category = require("../models/Category");
const Item = require("../models/Item");

// GET categories belonging to the authenticated user
exports.getCategories = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Sync categories from this user's existing items.
    const existingNames = await Item.distinct("category", { userId });

    for (const name of existingNames) {
      if (!name?.trim()) continue;

      const normalizedName = name.trim().toLowerCase();

      await Category.updateOne(
        { userId, normalizedName },
        {
          $setOnInsert: {
            userId,
            name: name.trim(),
            normalizedName,
          },
        },
        { upsert: true },
      );
    }

    const categories = await Category.find({ userId }).sort({ name: 1 });

    const categoriesWithCounts = await Promise.all(
      categories.map(async (category) => {
        const itemCount = await Item.countDocuments({
          userId,
          category: category.name,
        });

        return {
          ...category.toObject(),
          itemCount,
        };
      }),
    );

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categoriesWithCounts,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE a category for the authenticated user
exports.createCategory = async (req, res, next) => {
  try {
    const name = req.body.name?.trim();

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    if (name.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Category name cannot exceed 50 characters.",
      });
    }

    const userId = req.user.id;
    const normalizedName = name.toLowerCase();

    const existing = await Category.findOne({
      userId,
      normalizedName,
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "This category already exists.",
      });
    }

    const category = await Category.create({
      userId,
      name,
      normalizedName,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully.",
      data: category,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This category already exists.",
      });
    }

    next(error);
  }
};

// RENAME only the authenticated user's category and items
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const name = req.body.name?.trim();

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    if (name.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Category name cannot exceed 50 characters.",
      });
    }

    const category = await Category.findOne({
      _id: id,
      userId,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const normalizedName = name.toLowerCase();

    const duplicate = await Category.findOne({
      userId,
      normalizedName,
      _id: { $ne: id },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "A category with this name already exists.",
      });
    }

    const oldName = category.name;

    // Update only this user's items.
    await Item.updateMany(
      {
        userId,
        category: oldName,
      },
      {
        $set: { category: name },
      },
    );

    category.name = name;
    category.normalizedName = normalizedName;

    await category.save();

    res.status(200).json({
      success: true,
      message: "Category renamed successfully.",
      data: category,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A category with this name already exists.",
      });
    }

    next(error);
  }
};

// DELETE only the authenticated user's empty category
exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    const category = await Category.findOne({
      _id: id,
      userId,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const itemCount = await Item.countDocuments({
      userId,
      category: category.name,
    });

    if (itemCount > 0) {
      return res.status(409).json({
        success: false,
        message: `This category contains ${itemCount} item(s). Move them to another category before deleting it.`,
        itemCount,
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
