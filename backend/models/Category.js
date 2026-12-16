import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    // User who owns this category
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Category name
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      maxlength: 50,
    },

    // Category type
    type: {
      type: String,
      required: true,
      enum: ["expense", "income"],
    },

    // Parent category (used for subcategories)
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },

    // Category status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const Category = mongoose.model("Category", categorySchema);

export default Category;
