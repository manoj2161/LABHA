import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";
import getAccountBalances from "../utils/accountBalance.js";

const validAccountTypes = ["cash", "bank", "upi", "wallet"];

const isValidAccountName = (name) => {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    name.trim().length <= 50
  );
};

const isValidOpeningBalance = (balance) => {
  return (
    (typeof balance === "number" ||
      (typeof balance === "string" && balance.trim() !== "")) &&
    Number.isFinite(Number(balance)) &&
    Number(balance) >= 0
  );
};

// Create a new financial account
export const createAccount = async (req, res) => {
  try {
    const { name, type, openingBalance } = req.body;

    // Check required fields
    if (!name || !type) {
      return res.status(400).json({
        success: false,
        message: "Please provide account name and type",
      });
    }

    // Validate account name
    if (!isValidAccountName(name)) {
      return res.status(400).json({
        success: false,
        message: "Account name must be between 1 and 50 characters",
      });
    }

    // Validate account type
    if (!validAccountTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account type",
      });
    }

    // Validate opening balance
    if (
      openingBalance !== undefined &&
      !isValidOpeningBalance(openingBalance)
    ) {
      return res.status(400).json({
        success: false,
        message: "Opening balance must be a valid non-negative number",
      });
    }

    // Create account
    const account = await Account.create({
      user: req.user._id,
      name: name.trim(),
      type,
      openingBalance: openingBalance === undefined ? 0 : Number(openingBalance),
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      account,
    });
  } catch (error) {
    console.error("Account creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating account",
    });
  }
};

// Get all active accounts with their current balances
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({
      user: req.user._id,
      isActive: true,
    })
      .sort({ createdAt: -1 })
      .lean();

    const accountsWithBalance = await getAccountBalances(
      accounts,
      req.user._id,
    );

    return res.status(200).json({
      success: true,
      count: accountsWithBalance.length,
      accounts: accountsWithBalance,
    });
  } catch (error) {
    console.error("Fetching accounts error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching accounts",
    });
  }
};

// Get a single account by ID
export const getAccountById = async (req, res) => {
  try {
    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account ID",
      });
    }

    const account = await Account.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    const accountsWithBalance = await getAccountBalances(
      [account.toObject()],
      req.user._id,
    );

    return res.status(200).json({
      success: true,
      account: accountsWithBalance[0],
    });
  } catch (error) {
    console.error("Fetching account error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching account",
    });
  }
};

// Update an account
export const updateAccount = async (req, res) => {
  try {
    const { name, type, openingBalance } = req.body;

    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account ID",
      });
    }

    const account = await Account.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Active account not found",
      });
    }

    // Validate account name
    if (name !== undefined) {
      if (!isValidAccountName(name)) {
        return res.status(400).json({
          success: false,
          message: "Account name must be between 1 and 50 characters",
        });
      }

      account.name = name.trim();
    }

    // Validate account type
    if (type !== undefined) {
      if (!validAccountTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid account type",
        });
      }

      account.type = type;
    }

    // Opening balance can only be changed before transactions exist
    if (openingBalance !== undefined) {
      if (!isValidOpeningBalance(openingBalance)) {
        return res.status(400).json({
          success: false,
          message: "Opening balance must be a valid non-negative number",
        });
      }

      const existingTransaction = await Transaction.findOne({
        user: req.user._id,
        $or: [{ account: account._id }, { toAccount: account._id }],
      });

      if (existingTransaction) {
        return res.status(400).json({
          success: false,
          message: "Opening balance cannot be changed after transactions exist",
        });
      }

      account.openingBalance = Number(openingBalance);
    }

    await account.save();

    return res.status(200).json({
      success: true,
      message: "Account updated successfully",
      account,
    });
  } catch (error) {
    console.error("Account update error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating account",
    });
  }
};

// Deactivate an account
export const deleteAccount = async (req, res) => {
  try {
    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account ID",
      });
    }

    const account = await Account.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Active account not found",
      });
    }

    // Deactivate instead of permanently deleting
    account.isActive = false;

    await account.save();

    return res.status(200).json({
      success: true,
      message: "Account deactivated successfully",
    });
  } catch (error) {
    console.error("Account deletion error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting account",
    });
  }
};
