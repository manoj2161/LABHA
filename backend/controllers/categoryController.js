import mongoose from "mongoose";
import Category from "../models/Category.js";

// Validate MongoDB ID
const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Validate category name
const isValidName = (name) => {
  return typeof name === "string" && name.trim().length >= 2;
};

// Create a category or subcategory
export const createCategory = async (req, res) => {
  try {
    const { name, type, parent } = req.body;

    // Check required fields
    if (!name || !type) {
      return res.status(400).json({
        success: false,
        message: "Category name and type are required",
      });
    }

    // Validate category name
    if (!isValidName(name)) {
      return res.status(400).json({
        success: false,
        message: "Category name must contain at least 2 characters",
      });
    }

    // Validate category type
    if (!["expense", "income"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Category type must be expense or income",
      });
    }

    // Validate parent ID if creating a subcategory
    if (parent) {
      if (!isValidId(parent)) {
        return res.status(400).json({
          success: false,
          message: "Invalid parent category ID",
        });
      }

      const parentCategory = await Category.findOne({
        _id: parent,
        user: req.user._id,
        isActive: true,
      });

      if (!parentCategory) {
        return res.status(404).json({
          success: false,
          message: "Parent category not found",
        });
      }

      // Prevent nested subcategories
      if (parentCategory.parent) {
        return res.status(400).json({
          success: false,
          message: "Subcategories cannot have their own subcategories",
        });
      }

      // Subcategory type must match parent type
      if (parentCategory.type !== type) {
        return res.status(400).json({
          success: false,
          message: "Subcategory type must match parent category type",
        });
      }
    }

    // Create category
    const category = await Category.create({
      user: req.user._id,
      name: name.trim(),
      type,
      parent: parent || null,
    });

    return res.status(201).json({
      success: true,
      message: parent
        ? "Subcategory created successfully"
        : "Category created successfully",
      category,
    });
  } catch (error) {
    console.error("Create category error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating category",
    });
  }
};

// Get all categories with their subcategories
export const getCategories = async (req, res) => {
  try {
    const { type } = req.query;

    const filter = {
      user: req.user._id,
      isActive: true,
      parent: null,
    };

    // Optionally filter by expense or income
    if (type) {
      if (!["expense", "income"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category type",
        });
      }

      filter.type = type;
    }

    // Fetch main categories
    const categories = await Category.find(filter).sort({ name: 1 }).lean();

    const categoryIds = categories.map((category) => category._id);

    // Fetch their active subcategories
    const subcategories = await Category.find({
      user: req.user._id,
      isActive: true,
      parent: { $in: categoryIds },
    })
      .sort({ name: 1 })
      .lean();

    // Attach subcategories to their parent categories
    const categoriesWithSubcategories = categories.map((category) => ({
      ...category,
      subcategories: subcategories.filter(
        (subcategory) =>
          subcategory.parent.toString() === category._id.toString(),
      ),
    }));

    return res.status(200).json({
      success: true,
      count: categories.length,
      categories: categoriesWithSubcategories,
    });
  } catch (error) {
    console.error("Get categories error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching categories",
    });
  }
};

// Update category name
export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;

    // Validate category name
    if (!isValidName(name)) {
      return res.status(400).json({
        success: false,
        message: "Category name must contain at least 2 characters",
      });
    }

    // Validate category ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // Find category belonging to the logged-in user
    const category = await Category.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    category.name = name.trim();

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    console.error("Update category error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating category",
    });
  }
};

// Delete category (soft delete)
export const deleteCategory = async (req, res) => {
  try {
    // Validate category ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // Find category belonging to the logged-in user
    const category = await Category.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Deactivate category
    category.isActive = false;
    await category.save();

    // Also deactivate its subcategories
    await Category.updateMany(
      {
        parent: category._id,
        user: req.user._id,
        isActive: true,
      },
      {
        $set: {
          isActive: false,
        },
      },
    );

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete category error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting category",
    });
  }
};
