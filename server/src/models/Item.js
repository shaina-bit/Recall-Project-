const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
      index: true,
    },

    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },

    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    creator: {
      type: String,
      trim: true,
      default: "",
    },

    url: {
      type: String,
      trim: true,
      validate: {
        validator: (v) => !v || /^https?:\/\/.+/.test(v),
        message: "URL must start with http:// or https://",
      },
    },

    description: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["Want to", "In Progress", "Completed"],
      default: "Want to",
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    review: {
      type: String,
      trim: true,
    },

    tags: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (arr) => arr.length <= 50,
          message: "Too many tags",
        },
        {
          validator: (arr) =>
            new Set(arr.map((tag) => tag.trim().toLowerCase())).size ===
            arr.length,
          message: "Duplicate tags are not allowed",
        },
      ],
    },

    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Compound indexes for user-specific queries.
itemSchema.index({ userId: 1, category: 1 });
itemSchema.index({ userId: 1, status: 1 });
itemSchema.index({ userId: 1, isFavorite: 1 });
itemSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("Item", itemSchema);
