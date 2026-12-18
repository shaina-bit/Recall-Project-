const Category = require("../models/Category");
const Item = require("../models/Item");

// GET all categories
exports.getCategories = async (req, res, next) => {
  try {
    // Sync categories from existing items so old data is preserved.
    const existingNames = await Item.distinct("category");

    for (const name of existingNames) {
      if (!name?.trim()) continue;

      const normalizedName = name.trim().toLowerCase();

      await Category.updateOne(
        { normalizedName },
        {
          $setOnInsert: {
            name: name.trim(),
            normalizedName,
          },
        },
        { upsert: true },
      );
    }

    const categories = await Category.find().sort({ name: 1 });

    const categoriesWithCounts = await Promise.all(
      categories.map(async (category) => {
        const itemCount = await Item.countDocuments({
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

// CREATE a category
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

    const normalizedName = name.toLowerCase();

    const existing = await Category.findOne({ normalizedName });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "This category already exists.",
      });
    }

    const category = await Category.create({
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

// RENAME a category
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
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

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const normalizedName = name.toLowerCase();

    const duplicate = await Category.findOne({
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

    // Update all existing items using this category.
    await Item.updateMany({ category: oldName }, { $set: { category: name } });

    category.name = name;
    category.normalizedName = normalizedName;

    await category.save();

    res.status(200).json({
      success: true,
      message: "Category renamed successfully.",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE a category
exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const itemCount = await Item.countDocuments({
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
