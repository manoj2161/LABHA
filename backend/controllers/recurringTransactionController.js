import RecurringTransaction from "../models/RecurringTransaction.js";
import Account from "../models/Account.js";
import Category from "../models/Category.js";

// Validate recurring transaction data
const validateRecurringData = async (data, userId) => {
  const { type, amount, account, category, subcategory, frequency } = data;

  if (!["expense", "income"].includes(type)) {
    return "Type must be expense or income";
  }

  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
    return "Amount must be greater than zero";
  }

  if (!["daily", "weekly", "monthly", "yearly"].includes(frequency)) {
    return "Invalid recurring frequency";
  }

  const existingAccount = await Account.findOne({
    _id: account,
    user: userId,
    isActive: true,
  });

  if (!existingAccount) {
    return "Account not found";
  }

  const existingCategory = await Category.findOne({
    _id: category,
    user: userId,
    type,
    isActive: true,
    parent: null,
  });

  if (!existingCategory) {
    return "Category not found or does not match transaction type";
  }

  if (subcategory) {
    const existingSubcategory = await Category.findOne({
      _id: subcategory,
      user: userId,
      parent: category,
      type,
      isActive: true,
    });

    if (!existingSubcategory) {
      return "Invalid subcategory";
    }
  }

  return null;
};

// Create recurring transaction
export const createRecurringTransaction = async (req, res) => {
  try {
    const {
      type,
      amount,
      account,
      category,
      subcategory,
      description,
      frequency,
      startDate,
      nextDueDate,
      endDate,
      autoCreate,
    } = req.body;

    if (
      !type ||
      amount === undefined ||
      !account ||
      !category ||
      !frequency ||
      !startDate ||
      !nextDueDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const validationError = await validateRecurringData(
      {
        type,
        amount,
        account,
        category,
        subcategory,
        frequency,
      },
      req.user._id,
    );

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const recurringTransaction = await RecurringTransaction.create({
      user: req.user._id,
      type,
      amount: Number(amount),
      account,
      category,
      subcategory: subcategory || null,
      description,
      frequency,
      startDate,
      nextDueDate,
      endDate: endDate || null,
      autoCreate: autoCreate === true,
    });

    return res.status(201).json({
      success: true,
      message: "Recurring transaction created successfully",
      recurringTransaction,
    });
  } catch (error) {
    console.error("Creating recurring transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating recurring transaction",
    });
  }
};

// Get all recurring transactions
export const getRecurringTransactions = async (req, res) => {
  try {
    const recurringTransactions = await RecurringTransaction.find({
      user: req.user._id,
      isActive: true,
    })
      .populate("account", "name type")
      .populate("category", "name type")
      .populate("subcategory", "name")
      .sort({ nextDueDate: 1 });

    return res.status(200).json({
      success: true,
      count: recurringTransactions.length,
      recurringTransactions,
    });
  } catch (error) {
    console.error("Fetching recurring transactions error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching recurring transactions",
    });
  }
};

// Get single recurring transaction
export const getRecurringTransactionById = async (req, res) => {
  try {
    const recurringTransaction = await RecurringTransaction.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    })
      .populate("account", "name type")
      .populate("category", "name type")
      .populate("subcategory", "name");

    if (!recurringTransaction) {
      return res.status(404).json({
        success: false,
        message: "Recurring transaction not found",
      });
    }

    return res.status(200).json({
      success: true,
      recurringTransaction,
    });
  } catch (error) {
    console.error("Fetching recurring transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching recurring transaction",
    });
  }
};

// Update recurring transaction
export const updateRecurringTransaction = async (req, res) => {
  try {
    const recurringTransaction = await RecurringTransaction.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!recurringTransaction) {
      return res.status(404).json({
        success: false,
        message: "Recurring transaction not found",
      });
    }

    const allowedFields = [
      "type",
      "amount",
      "account",
      "category",
      "subcategory",
      "description",
      "frequency",
      "startDate",
      "nextDueDate",
      "endDate",
      "autoCreate",
    ];

    const updatedData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updatedData[field] = req.body[field];
      }
    });

    const finalData = {
      type: updatedData.type ?? recurringTransaction.type,
      amount: updatedData.amount ?? recurringTransaction.amount,
      account: updatedData.account ?? recurringTransaction.account,
      category: updatedData.category ?? recurringTransaction.category,
      subcategory:
        updatedData.subcategory !== undefined
          ? updatedData.subcategory
          : recurringTransaction.subcategory,
      frequency: updatedData.frequency ?? recurringTransaction.frequency,
    };

    const validationError = await validateRecurringData(
      finalData,
      req.user._id,
    );

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    allowedFields.forEach((field) => {
      if (updatedData[field] !== undefined) {
        recurringTransaction[field] = updatedData[field];
      }
    });

    recurringTransaction.amount = Number(finalData.amount);
    recurringTransaction.subcategory = finalData.subcategory || null;

    await recurringTransaction.save();

    return res.status(200).json({
      success: true,
      message: "Recurring transaction updated successfully",
      recurringTransaction,
    });
  } catch (error) {
    console.error("Updating recurring transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating recurring transaction",
    });
  }
};

// Deactivate recurring transaction
export const deleteRecurringTransaction = async (req, res) => {
  try {
    const recurringTransaction = await RecurringTransaction.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!recurringTransaction) {
      return res.status(404).json({
        success: false,
        message: "Recurring transaction not found",
      });
    }

    recurringTransaction.isActive = false;
    await recurringTransaction.save();

    return res.status(200).json({
      success: true,
      message: "Recurring transaction deactivated successfully",
    });
  } catch (error) {
    console.error("Deleting recurring transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deactivating recurring transaction",
    });
  }
};
