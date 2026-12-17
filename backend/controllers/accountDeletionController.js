import mongoose from "mongoose";
import User from "../models/User.js";
import Account from "../models/Account.js";
import Category from "../models/Category.js";
import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";
import Person from "../models/Person.js";
import Settlement from "../models/Settlement.js";
import Repayment from "../models/Repayment.js";
import Notification from "../models/Notification.js";
import RecurringTransaction from "../models/RecurringTransaction.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Delete user account and all related data
export const deleteAccount = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { password } = req.body;

    // Check password
    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Password is required to delete your account",
      });
    }

    // Fetch user with password
    const user = await User.findById(req.user._id).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Verify password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password",
      });
    }

    // Delete all user data in one database transaction
    await session.withTransaction(async () => {
      await Account.deleteMany({ user: user._id }, { session });

      await Category.deleteMany({ user: user._id }, { session });

      await Transaction.deleteMany({ user: user._id }, { session });

      await Budget.deleteMany({ user: user._id }, { session });

      await Person.deleteMany({ user: user._id }, { session });

      await Settlement.deleteMany({ user: user._id }, { session });

      await Repayment.deleteMany({ user: user._id }, { session });

      await Notification.deleteMany({ user: user._id }, { session });

      await RecurringTransaction.deleteMany({ user: user._id }, { session });

      await User.deleteOne({ _id: user._id }, { session });
    });

    // Clear authentication cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Account and all associated data deleted successfully",
    });
  } catch (error) {
    console.error("Account deletion error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting your account",
    });
  } finally {
    await session.endSession();
  }
};
