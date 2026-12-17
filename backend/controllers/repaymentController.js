import mongoose from "mongoose";
import Repayment from "../models/Repayment.js";
import Settlement from "../models/Settlement.js";
import Account from "../models/Account.js";

// Validate MongoDB ID
const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Validate repayment amount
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

// Create a repayment
export const createRepayment = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { settlement, amount, account, description, date } = req.body;

    // Check required fields
    if (!settlement || amount === undefined || amount === null || !account) {
      return res.status(400).json({
        success: false,
        message: "Settlement, amount, and account are required",
      });
    }

    // Validate IDs
    if (!isValidId(settlement) || !isValidId(account)) {
      return res.status(400).json({
        success: false,
        message: "Invalid settlement or account ID",
      });
    }

    // Validate amount
    if (!isValidAmount(amount)) {
      return res.status(400).json({
        success: false,
        message: "Repayment amount must be greater than zero",
      });
    }

    // Validate date
    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid repayment date",
      });
    }

    // Validate description
    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be a string",
      });
    }

    // Find settlement belonging to this user
    const existingSettlement = await Settlement.findOne({
      _id: settlement,
      user: req.user._id,
      isActive: true,
    });

    if (!existingSettlement) {
      return res.status(404).json({
        success: false,
        message: "Settlement not found",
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

    // Prevent overpayment
    const remainingAmount =
      existingSettlement.amount - existingSettlement.paidAmount;

    if (Number(amount) > remainingAmount) {
      return res.status(400).json({
        success: false,
        message: `Repayment cannot exceed the remaining amount of ${remainingAmount}`,
      });
    }

    // Save repayment and update settlement together
    await session.withTransaction(async () => {
      const repayment = await Repayment.create(
        [
          {
            user: req.user._id,
            settlement,
            amount: Number(amount),
            account,
            description: description?.trim() || "",
            date: date || new Date(),
          },
        ],
        { session },
      );

      const updatedSettlement = await Settlement.findOneAndUpdate(
        {
          _id: settlement,
          user: req.user._id,
          isActive: true,
          paidAmount: existingSettlement.paidAmount,
        },
        {
          $inc: {
            paidAmount: Number(amount),
          },
        },
        {
          new: true,
          session,
        },
      );

      // Detect concurrent repayment changes
      if (!updatedSettlement) {
        throw new Error(
          "Settlement was updated by another request. Please try again.",
        );
      }

      // Update settlement status
      updatedSettlement.status =
        updatedSettlement.paidAmount >= updatedSettlement.amount
          ? "settled"
          : "partial";

      await updatedSettlement.save({ session });

      return repayment;
    });

    return res.status(201).json({
      success: true,
      message: "Repayment recorded successfully",
    });
  } catch (error) {
    console.error("Creating repayment error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.message || "Something went wrong while recording repayment",
    });
  } finally {
    await session.endSession();
  }
};

// Get all repayments
export const getRepayments = async (req, res) => {
  try {
    const repayments = await Repayment.find({
      user: req.user._id,
    })
      .populate("settlement", "type amount paidAmount status")
      .populate("account", "name type")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: repayments.length,
      repayments,
    });
  } catch (error) {
    console.error("Fetching repayments error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching repayments",
    });
  }
};

// Get repayments for a settlement
export const getRepaymentsBySettlement = async (req, res) => {
  try {
    // Validate settlement ID
    if (!isValidId(req.params.settlementId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid settlement ID",
      });
    }

    // Verify settlement belongs to this user
    const existingSettlement = await Settlement.findOne({
      _id: req.params.settlementId,
      user: req.user._id,
      isActive: true,
    });

    if (!existingSettlement) {
      return res.status(404).json({
        success: false,
        message: "Settlement not found",
      });
    }

    const repayments = await Repayment.find({
      settlement: req.params.settlementId,
      user: req.user._id,
    })
      .populate("account", "name type")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: repayments.length,
      repayments,
    });
  } catch (error) {
    console.error("Fetching settlement repayments error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching repayments",
    });
  }
};
