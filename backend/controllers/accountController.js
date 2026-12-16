import Account from "../models/Account.js";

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

    // Create account
    const account = await Account.create({
      user: req.user._id,
      name,
      type,
      openingBalance: openingBalance ?? 0,
    });

    // Send successful response
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      account,
    });
  } catch (error) {
    console.error("Account creation error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while creating account",
    });
  }
};

// Get all accounts belonging to the logged-in user
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({
      user: req.user._id,
      isActive: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: accounts.length,
      accounts,
    });
  } catch (error) {
    console.error("Fetching accounts error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching accounts",
    });
  }
};

export const getAccountById = async (req, res) => {
  try {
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

    res.status(200).json({
      success: true,
      account,
    });
  } catch (error) {
    console.error("Fetching account error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching account",
    });
  }
};

export const updateAccount = async (req, res) => {
  try {
    const { name, type, openingBalance } = req.body;

    // Find account belonging to the logged-in user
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

    // Update only the fields provided
    if (name !== undefined) {
      account.name = name;
    }

    if (type !== undefined) {
      account.type = type;
    }

    if (openingBalance !== undefined) {
      account.openingBalance = openingBalance;
    }

    // Save updated account
    await account.save();

    res.status(200).json({
      success: true,
      message: "Account updated successfully",
      account,
    });
  } catch (error) {
    console.error("Account update error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while updating account",
    });
  }
};

export const deleteAccount = async (req, res) => {
  try {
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

    // Deactivate account instead of permanently deleting it
    account.isActive = false;

    await account.save();

    res.status(200).json({
      success: true,
      message: "Account deactivated successfully",
    });
  } catch (error) {
    console.error("Account deletion error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while deleting account",
    });
  }
};
