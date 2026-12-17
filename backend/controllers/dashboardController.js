import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";
import getAccountBalances from "../utils/accountBalance.js";

// Get dashboard summary
export const getDashboard = async (req, res) => {
  try {
    // Get user's active accounts
    const accounts = await Account.find({
      user: req.user._id,
      isActive: true,
    }).lean();

    // Calculate current balance for each account
    const accountsWithBalance = await getAccountBalances(
      accounts,
      req.user._id,
    );

    // Calculate total balance
    const totalBalance = accountsWithBalance.reduce(
      (total, account) => total + account.currentBalance,
      0,
    );

    // Get total income
    const incomeResult = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          type: "income",
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    // Get total expenses
    const expenseResult = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          type: "expense",
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalIncome = incomeResult[0]?.total || 0;
    const totalExpenses = expenseResult[0]?.total || 0;

    // Calculate net savings
    const netSavings = totalIncome - totalExpenses;

    // Get recent transactions
    const recentTransactions = await Transaction.find({
      user: req.user._id,
    })
      .populate("account", "name type")
      .populate("toAccount", "name type")
      .populate("category", "name")
      .populate("subcategory", "name")
      .sort({ date: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      dashboard: {
        totalBalance,
        totalIncome,
        totalExpenses,
        netSavings,
        accountCount: accounts.length,
        recentTransactions,
      },
    });
  } catch (error) {
    console.error("Fetching dashboard error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching dashboard",
    });
  }
};
