import Transaction from "../models/Transaction.js";
import Account from "../models/Account.js";
import Category from "../models/Category.js";

// Create a transaction
export const createTransaction = async (req, res) => {
  try {
    const {
      type,
      amount,
      account,
      toAccount,
      category,
      subcategory,
      description,
      date,
    } = req.body;

    // Check required fields
    if (!type || !amount || !account) {
      return res.status(400).json({
        success: false,
        message: "Type, amount and account are required",
      });
    }

    // Validate transaction type
    if (!["expense", "income", "transfer"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction type",
      });
    }

    // Validate amount
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    // Check source account
    const sourceAccount = await Account.findOne({
      _id: account,
      user: req.user._id,
      isActive: true,
    });

    if (!sourceAccount) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    // Validate transfer
    if (type === "transfer") {
      if (!toAccount) {
        return res.status(400).json({
          success: false,
          message: "Destination account is required",
        });
      }

      if (account === toAccount) {
        return res.status(400).json({
          success: false,
          message: "Source and destination accounts cannot be the same",
        });
      }

      const destinationAccount = await Account.findOne({
        _id: toAccount,
        user: req.user._id,
        isActive: true,
      });

      if (!destinationAccount) {
        return res.status(404).json({
          success: false,
          message: "Destination account not found",
        });
      }
    }

    // Validate expense or income category
    if (type !== "transfer") {
      if (!category) {
        return res.status(400).json({
          success: false,
          message: "Category is required",
        });
      }

      const selectedCategory = await Category.findOne({
        _id: category,
        user: req.user._id,
        isActive: true,
        parent: null,
        type,
      });

      if (!selectedCategory) {
        return res.status(404).json({
          success: false,
          message: "Category not found or category type does not match",
        });
      }

      // Validate optional subcategory
      if (subcategory) {
        const selectedSubcategory = await Category.findOne({
          _id: subcategory,
          user: req.user._id,
          isActive: true,
          parent: selectedCategory._id,
          type,
        });

        if (!selectedSubcategory) {
          return res.status(400).json({
            success: false,
            message: "Invalid subcategory for this category",
          });
        }
      }
    }

    // Create transaction
    const transaction = await Transaction.create({
      user: req.user._id,
      type,
      amount: Number(amount),
      account,
      toAccount: type === "transfer" ? toAccount : null,
      category: type !== "transfer" ? category : null,
      subcategory: type !== "transfer" ? subcategory || null : null,
      description,
      date,
    });

    res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    console.error("Create transaction error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while creating transaction",
    });
  }
};

// Get all transactions
export const getTransactions = async (req, res) => {
  try {
    const { type, account } = req.query;

    const filter = {
      user: req.user._id,
    };

    // Filter by transaction type
    if (type) {
      if (!["expense", "income", "transfer"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid transaction type",
        });
      }

      filter.type = type;
    }

    // Filter by account
    if (account) {
      filter.$or = [{ account }, { toAccount: account }];
    }

    const transactions = await Transaction.find(filter)
      .populate("account", "name type")
      .populate("toAccount", "name type")
      .populate("category", "name type")
      .populate("subcategory", "name type")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    console.error("Get transactions error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching transactions",
    });
  }
};

// Get a single transaction by ID
export const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user._id,
    })
      .populate("account", "name type")
      .populate("toAccount", "name type")
      .populate("category", "name type")
      .populate("subcategory", "name type");

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      success: true,
      transaction,
    });
  } catch (error) {
    console.error("Get transaction error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching transaction",
    });
  }
};

// Update an existing transaction
export const updateTransaction = async (req, res) => {
  try {
    const {
      amount,
      account,
      toAccount,
      category,
      subcategory,
      description,
      date,
    } = req.body;

    // Find transaction belonging to the logged-in user
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    // Validate amount
    if (amount !== undefined) {
      if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        return res.status(400).json({
          success: false,
          message: "Amount must be greater than zero",
        });
      }

      transaction.amount = Number(amount);
    }

    // Update source account
    if (account !== undefined) {
      const sourceAccount = await Account.findOne({
        _id: account,
        user: req.user._id,
        isActive: true,
      });

      if (!sourceAccount) {
        return res.status(404).json({
          success: false,
          message: "Account not found",
        });
      }

      transaction.account = account;
    }

    // Update destination account for transfers
    if (transaction.type === "transfer") {
      if (toAccount !== undefined) {
        transaction.toAccount = toAccount;
      }

      if (transaction.account.toString() === transaction.toAccount.toString()) {
        return res.status(400).json({
          success: false,
          message: "Source and destination accounts cannot be the same",
        });
      }

      const destinationAccount = await Account.findOne({
        _id: transaction.toAccount,
        user: req.user._id,
        isActive: true,
      });

      if (!destinationAccount) {
        return res.status(404).json({
          success: false,
          message: "Destination account not found",
        });
      }
    }

    // Update category for expense or income
    if (transaction.type !== "transfer") {
      if (category !== undefined) {
        transaction.category = category;
      }

      const selectedCategory = await Category.findOne({
        _id: transaction.category,
        user: req.user._id,
        isActive: true,
        parent: null,
        type: transaction.type,
      });

      if (!selectedCategory) {
        return res.status(400).json({
          success: false,
          message: "Invalid category",
        });
      }

      if (subcategory !== undefined) {
        transaction.subcategory = subcategory || null;
      }

      // Validate subcategory if selected
      if (transaction.subcategory) {
        const selectedSubcategory = await Category.findOne({
          _id: transaction.subcategory,
          user: req.user._id,
          isActive: true,
          parent: selectedCategory._id,
          type: transaction.type,
        });

        if (!selectedSubcategory) {
          return res.status(400).json({
            success: false,
            message: "Invalid subcategory",
          });
        }
      }
    }

    // Update description
    if (description !== undefined) {
      transaction.description = description;
    }

    // Update date
    if (date !== undefined) {
      const newDate = new Date(date);

      if (isNaN(newDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid transaction date",
        });
      }

      transaction.date = newDate;
    }

    await transaction.save();

    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    console.error("Update transaction error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while updating transaction",
    });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    await transaction.deleteOne();

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    console.error("Delete transaction error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while deleting transaction",
    });
  }
};