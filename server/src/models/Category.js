const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    normalizedName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

// Category names must be unique per user, not globally.
categorySchema.index({ userId: 1, normalizedName: 1 }, { unique: true });

module.exports = mongoose.model("Category", categorySchema);
