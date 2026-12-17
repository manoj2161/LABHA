import Budget from "../models/Budget.js";
import Category from "../models/Category.js";

// Supported budget periods
const validPeriods = ["weekly", "monthly", "yearly"];

// Validate budget amount
const validateAmount = (amount) => {
  return Number.isFinite(Number(amount)) && Number(amount) > 0;
};

// Validate budget dates
const validateDates = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    !startDate ||
    !endDate ||
    isNaN(start.getTime()) ||
    isNaN(end.getTime())
  ) {
    return false;
  }

  if (end < start) {
    return false;
  }

  return true;
};

// Validate expense category
const validateCategory = async (category, userId) => {
  return Category.findOne({
    _id: category,
    user: userId,
    type: "expense",
    isActive: true,
    parent: null,
  });
};

// Create a new budget
export const createBudget = async (req, res) => {
  try {
    const { category, amount, period, startDate, endDate } = req.body;

    if (!category || amount === undefined || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    if (!validateAmount(amount)) {
      return res.status(400).json({
        success: false,
        message: "Budget amount must be greater than zero",
      });
    }

    if (!validateDates(startDate, endDate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid budget dates or date range",
      });
    }

    if (period && !validPeriods.includes(period)) {
      return res.status(400).json({
        success: false,
        message: "Invalid budget period",
      });
    }

    const existingCategory = await validateCategory(category, req.user._id);

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Expense category not found",
      });
    }

    const budget = await Budget.create({
      user: req.user._id,
      category,
      amount: Number(amount),
      period: period || "monthly",
      startDate: new Date(startDate),
      endDate: new Date(endDate),
    });

    return res.status(201).json({
      success: true,
      message: "Budget created successfully",
      budget,
    });
  } catch (error) {
    console.error("Creating budget error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating budget",
    });
  }
};

// Get all budgets of logged-in user
export const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({
      user: req.user._id,
      isActive: true,
    })
      .populate("category", "name type")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: budgets.length,
      budgets,
    });
  } catch (error) {
    console.error("Fetching budgets error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching budgets",
    });
  }
};

// Get a single budget
export const getBudgetById = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    }).populate("category", "name type");

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    return res.status(200).json({
      success: true,
      budget,
    });
  } catch (error) {
    console.error("Fetching budget error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching budget",
    });
  }
};

// Update a budget
export const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    const { category, amount, period, startDate, endDate } = req.body;

    // Validate amount
    if (amount !== undefined) {
      if (!validateAmount(amount)) {
        return res.status(400).json({
          success: false,
          message: "Budget amount must be greater than zero",
        });
      }

      budget.amount = Number(amount);
    }

    // Validate category
    if (category !== undefined) {
      const existingCategory = await validateCategory(category, req.user._id);

      if (!existingCategory) {
        return res.status(404).json({
          success: false,
          message: "Expense category not found",
        });
      }

      budget.category = category;
    }

    // Validate period
    if (period !== undefined) {
      if (!validPeriods.includes(period)) {
        return res.status(400).json({
          success: false,
          message: "Invalid budget period",
        });
      }

      budget.period = period;
    }

    // Validate updated date range
    const finalStartDate =
      startDate !== undefined ? startDate : budget.startDate;

    const finalEndDate = endDate !== undefined ? endDate : budget.endDate;

    if (!validateDates(finalStartDate, finalEndDate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid budget dates or date range",
      });
    }

    budget.startDate = new Date(finalStartDate);
    budget.endDate = new Date(finalEndDate);

    await budget.save();

    return res.status(200).json({
      success: true,
      message: "Budget updated successfully",
      budget,
    });
  } catch (error) {
    console.error("Updating budget error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating budget",
    });
  }
};

// Delete a budget (soft delete)
export const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    budget.isActive = false;

    await budget.save();

    return res.status(200).json({
      success: true,
      message: "Budget deleted successfully",
    });
  } catch (error) {
    console.error("Deleting budget error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting budget",
    });
  }
};
