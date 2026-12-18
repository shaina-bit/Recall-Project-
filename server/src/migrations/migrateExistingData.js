const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/User");
const Item = require("../models/Item");
const Category = require("../models/Category");

const EXISTING_USER_ID = "6b2535842bc56be2fd87c06a";

async function migrateExistingData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected.");

    // Verify that the destination user exists.
    const user = await User.findById(EXISTING_USER_ID);

    if (!user) {
      throw new Error("Migration user does not exist.");
    }

    console.log(`Assigning existing data to ${user.email}`);

    // Count records before migration.
    const itemsBefore = await Item.countDocuments();
    const categoriesBefore = await Category.countDocuments();

    // Assign only unowned items.
    const itemResult = await Item.updateMany(
      {
        $or: [{ userId: { $exists: false } }, { userId: null }],
      },
      {
        $set: { userId: user._id },
      },
    );

    // Assign only unowned categories.
    const categoryResult = await Category.updateMany(
      {
        $or: [{ userId: { $exists: false } }, { userId: null }],
      },
      {
        $set: { userId: user._id },
      },
    );

    console.log("Data ownership migration completed.");

    // Remove the old globally unique category index.
    const indexes = await Category.collection.indexes();

    const oldIndex = indexes.find(
      (index) =>
        index.key?.normalizedName === 1 && Object.keys(index.key).length === 1,
    );

    if (oldIndex) {
      await Category.collection.dropIndex(oldIndex.name);
      console.log("Old global category index removed.");
    }

    // Create the new per-user unique category index.
    await Category.collection.createIndex(
      { userId: 1, normalizedName: 1 },
      { unique: true },
    );

    console.log("New user-specific category index created.");

    // Verify migration.
    const unownedItems = await Item.countDocuments({
      $or: [{ userId: { $exists: false } }, { userId: null }],
    });

    const unownedCategories = await Category.countDocuments({
      $or: [{ userId: { $exists: false } }, { userId: null }],
    });

    const itemsAfter = await Item.countDocuments();
    const categoriesAfter = await Category.countDocuments();

    console.log("\n========== MIGRATION REPORT ==========");
    console.log("Items before:", itemsBefore);
    console.log("Items after:", itemsAfter);
    console.log("Items assigned:", itemResult.modifiedCount);
    console.log("Unowned items:", unownedItems);

    console.log("Categories before:", categoriesBefore);
    console.log("Categories after:", categoriesAfter);
    console.log("Categories assigned:", categoryResult.modifiedCount);
    console.log("Unowned categories:", unownedCategories);

    if (
      itemsBefore !== itemsAfter ||
      categoriesBefore !== categoriesAfter ||
      unownedItems !== 0 ||
      unownedCategories !== 0
    ) {
      throw new Error("Migration verification failed.");
    }

    console.log("\nMigration verified successfully!");
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

migrateExistingData();
