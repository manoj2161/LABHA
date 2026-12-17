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

// Create user data backup
export const createBackup = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get user information without password
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Fetch all user data
    const [
      accounts,
      categories,
      transactions,
      budgets,
      people,
      settlements,
      repayments,
      notifications,
      recurringTransactions,
    ] = await Promise.all([
      Account.find({ user: userId }),
      Category.find({ user: userId }),
      Transaction.find({ user: userId }),
      Budget.find({ user: userId }),
      Person.find({ user: userId }),
      Settlement.find({ user: userId }),
      Repayment.find({ user: userId }),
      Notification.find({ user: userId }),
      RecurringTransaction.find({ user: userId }),
    ]);

    // Build backup object
    const backup = {
      appName: "LABHA",
      backupVersion: 1,
      backupDate: new Date().toISOString(),

      user,

      data: {
        accounts,
        categories,
        transactions,
        budgets,
        people,
        settlements,
        repayments,
        notifications,
        recurringTransactions,
      },
    };

    // Return backup as JSON
    return res.status(200).json({
      success: true,
      message: "Backup created successfully",
      backup,
    });
  } catch (error) {
    console.error("Creating backup error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating backup",
    });
  }
};
