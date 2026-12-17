const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },

    category: {
      type: String,
      required: true,
      enum: ["Book", "Article", "Music", "Movie", "Podcast", "Video"],
    },

    creator: {
      type: String,
      trim: true,
      required: true, // ① creator now required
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
      default: [], // ⑤ tags default to empty array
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

// ① Add individual indexes for frequently‑queried fields
itemSchema.index({ category: 1 });
itemSchema.index({ status: 1 });
itemSchema.index({ isFavorite: 1 });

module.exports = mongoose.model("Item", itemSchema);
