import mongoose from "mongoose";
import Settlement from "../models/Settlement.js";
import Person from "../models/Person.js";
import Account from "../models/Account.js";

// Validate MongoDB ID
const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Validate amount
const isValidAmount = (amount) => {
  return Number.isFinite(Number(amount)) && Number(amount) > 0;
};

// Validate date
const isValidDate = (date) => {
  return (
    date === undefined ||
    date === null ||
    date === "" ||
    !isNaN(new Date(date).getTime())
  );
};

// Create a settlement
export const createSettlement = async (req, res) => {
  try {
    const { person, type, amount, account, description, date, dueDate } =
      req.body;

    // Check required fields
    if (
      !person ||
      !type ||
      amount === undefined ||
      amount === null ||
      !account
    ) {
      return res.status(400).json({
        success: false,
        message: "Person, type, amount, and account are required",
      });
    }

    // Validate IDs
    if (!isValidId(person) || !isValidId(account)) {
      return res.status(400).json({
        success: false,
        message: "Invalid person or account ID",
      });
    }

    // Validate settlement type
    if (!["lent", "borrowed"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Settlement type must be lent or borrowed",
      });
    }

    // Validate amount
    if (!isValidAmount(amount)) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    // Validate dates
    if (!isValidDate(date) || !isValidDate(dueDate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid settlement date or due date",
      });
    }

    // Validate description
    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be a string",
      });
    }

    // Find person belonging to this user
    const existingPerson = await Person.findOne({
      _id: person,
      user: req.user._id,
      isActive: true,
    });

    if (!existingPerson) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    // Find account belonging to this user
    const existingAccount = await Account.findOne({
      _id: account,
      user: req.user._id,
      isActive: true,
    });

    if (!existingAccount) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    // Create settlement
    const settlement = await Settlement.create({
      user: req.user._id,
      person,
      type,
      amount: Number(amount),
      paidAmount: 0,
      account,
      description: description?.trim() || "",
      date: date || new Date(),
      dueDate: dueDate || null,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Settlement created successfully",
      settlement,
    });
  } catch (error) {
    console.error("Creating settlement error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating settlement",
    });
  }
};

// Get all settlements
export const getSettlements = async (req, res) => {
  try {
    const settlements = await Settlement.find({
      user: req.user._id,
      isActive: true,
    })
      .populate("person", "name")
      .populate("account", "name type")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: settlements.length,
      settlements,
    });
  } catch (error) {
    console.error("Fetching settlements error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching settlements",
    });
  }
};

// Get a single settlement
export const getSettlementById = async (req, res) => {
  try {
    // Validate settlement ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid settlement ID",
      });
    }

    const settlement = await Settlement.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    })
      .populate("person", "name")
      .populate("account", "name type");

    if (!settlement) {
      return res.status(404).json({
        success: false,
        message: "Settlement not found",
      });
    }

    return res.status(200).json({
      success: true,
      settlement,
    });
  } catch (error) {
    console.error("Fetching settlement error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching settlement",
    });
  }
};

// Update a settlement
export const updateSettlement = async (req, res) => {
  try {
    // Validate settlement ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid settlement ID",
      });
    }

    const settlement = await Settlement.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!settlement) {
      return res.status(404).json({
        success: false,
        message: "Settlement not found",
      });
    }

    const { person, type, amount, account, description, date, dueDate } =
      req.body;

    // Prevent changing the settlement type after repayments
    if (type !== undefined) {
      if (!["lent", "borrowed"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid settlement type",
        });
      }

      if (settlement.paidAmount > 0 && type !== settlement.type) {
        return res.status(400).json({
          success: false,
          message: "Cannot change settlement type after repayments",
        });
      }

      settlement.type = type;
    }

    // Validate person
    if (person !== undefined) {
      if (!isValidId(person)) {
        return res.status(400).json({
          success: false,
          message: "Invalid person ID",
        });
      }

      const existingPerson = await Person.findOne({
        _id: person,
        user: req.user._id,
        isActive: true,
      });

      if (!existingPerson) {
        return res.status(404).json({
          success: false,
          message: "Person not found",
        });
      }

      settlement.person = person;
    }

    // Validate account
    if (account !== undefined) {
      if (!isValidId(account)) {
        return res.status(400).json({
          success: false,
          message: "Invalid account ID",
        });
      }

      const existingAccount = await Account.findOne({
        _id: account,
        user: req.user._id,
        isActive: true,
      });

      if (!existingAccount) {
        return res.status(404).json({
          success: false,
          message: "Account not found",
        });
      }

      settlement.account = account;
    }

    // Validate amount
    if (amount !== undefined) {
      if (!isValidAmount(amount)) {
        return res.status(400).json({
          success: false,
          message: "Amount must be greater than zero",
        });
      }

      if (Number(amount) < settlement.paidAmount) {
        return res.status(400).json({
          success: false,
          message: "Amount cannot be less than the amount already repaid",
        });
      }

      settlement.amount = Number(amount);
    }

    // Validate description
    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Description must be a string",
        });
      }

      settlement.description = description.trim();
    }

    // Validate date
    if (date !== undefined) {
      if (!isValidDate(date)) {
        return res.status(400).json({
          success: false,
          message: "Invalid settlement date",
        });
      }

      settlement.date = date;
    }

    // Validate due date
    if (dueDate !== undefined) {
      if (!isValidDate(dueDate)) {
        return res.status(400).json({
          success: false,
          message: "Invalid due date",
        });
      }

      settlement.dueDate = dueDate || null;
    }

    // Recalculate status
    settlement.status =
      settlement.paidAmount >= settlement.amount
        ? "settled"
        : settlement.paidAmount > 0
          ? "partial"
          : "pending";

    await settlement.save();

    return res.status(200).json({
      success: true,
      message: "Settlement updated successfully",
      settlement,
    });
  } catch (error) {
    console.error("Updating settlement error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating settlement",
    });
  }
};

// Soft delete a settlement
export const deleteSettlement = async (req, res) => {
  try {
    // Validate settlement ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid settlement ID",
      });
    }

    const settlement = await Settlement.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!settlement) {
      return res.status(404).json({
        success: false,
        message: "Settlement not found",
      });
    }

    // Prevent deleting settlements with repayments
    if (settlement.paidAmount > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete a settlement that has repayments",
      });
    }

    settlement.isActive = false;
    await settlement.save();

    return res.status(200).json({
      success: true,
      message: "Settlement deleted successfully",
    });
  } catch (error) {
    console.error("Deleting settlement error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting settlement",
    });
  }
};
