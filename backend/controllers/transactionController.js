import Transaction from "../models/Transaction.js";
import Account from "../models/Account.js";
import Category from "../models/Category.js";
import getAccountBalances from "../utils/accountBalance.js";

import {
  isValidId,
  isValidAmount,
  isValidTransactionType,
  isValidTransactionDate,
} from "../utils/transactionValidation.js";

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
    if (!type || amount === undefined || amount === null || !account) {
      return res.status(400).json({
        success: false,
        message: "Type, amount and account are required",
      });
    }

    // Validate transaction type
    if (!isValidTransactionType(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction type",
      });
    }

    // Validate amount
    if (!isValidAmount(amount)) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    // Validate source account ID
    if (!isValidId(account)) {
      return res.status(400).json({
        success: false,
        message: "Invalid source account ID",
      });
    }

    // Validate date
    if (!isValidTransactionDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction date",
      });
    }

    // Find source account belonging to this user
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

    // Credit cards cannot be used for income
    if (type === "income" && sourceAccount.type === "creditCard") {
      return res.status(400).json({
        success: false,
        message: "Income cannot be added to a credit card account",
      });
    }

    let destinationAccount = null;

    // Validate transfer accounts
    if (type === "transfer") {
      if (!toAccount) {
        return res.status(400).json({
          success: false,
          message: "Destination account is required",
        });
      }

      if (!isValidId(toAccount)) {
        return res.status(400).json({
          success: false,
          message: "Invalid destination account ID",
        });
      }

      if (account.toString() === toAccount.toString()) {
        return res.status(400).json({
          success: false,
          message: "Source and destination accounts cannot be the same",
        });
      }

      destinationAccount = await Account.findOne({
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

      // Credit cards cannot be the source of a transfer
      if (sourceAccount.type === "creditCard") {
        return res.status(400).json({
          success: false,
          message: "Credit cards cannot be used as transfer source accounts",
        });
      }
    }

    // Validate category for income or expense
    if (type !== "transfer") {
      if (!category) {
        return res.status(400).json({
          success: false,
          message: "Category is required",
        });
      }

      if (!isValidId(category)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category ID",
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

      // Validate subcategory if provided
      if (subcategory) {
        if (!isValidId(subcategory)) {
          return res.status(400).json({
            success: false,
            message: "Invalid subcategory ID",
          });
        }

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

    // Check credit limit for credit card expenses
    if (type === "expense" && sourceAccount.type === "creditCard") {
      const [cardBalance] = await getAccountBalances(
        [sourceAccount],
        req.user._id,
      );

      if (
        cardBalance.availableCredit !== null &&
        Number(amount) > cardBalance.availableCredit
      ) {
        return res.status(400).json({
          success: false,
          message: `Insufficient available credit. Available credit: ${cardBalance.availableCredit}`,
        });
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
      description: description || "",
      date: date || new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    console.error("Create transaction error:", error);

    return res.status(500).json({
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
      if (!isValidTransactionType(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid transaction type",
        });
      }

      filter.type = type;
    }

    // Filter by account
    if (account) {
      if (!isValidId(account)) {
        return res.status(400).json({
          success: false,
          message: "Invalid account ID",
        });
      }

      filter.$or = [{ account }, { toAccount: account }];
    }

    const transactions = await Transaction.find(filter)
      .populate("account", "name type")
      .populate("toAccount", "name type")
      .populate("category", "name type")
      .populate("subcategory", "name type")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    console.error("Get transactions error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching transactions",
    });
  }
};

// Get a single transaction by ID
export const getTransactionById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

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

    return res.status(200).json({
      success: true,
      transaction,
    });
  } catch (error) {
    console.error("Get transaction error:", error);

    return res.status(500).json({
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

    // Validate transaction ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

    // Find transaction belonging to this user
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

    // Update amount
    if (amount !== undefined) {
      if (!isValidAmount(amount)) {
        return res.status(400).json({
          success: false,
          message: "Amount must be greater than zero",
        });
      }

      transaction.amount = Number(amount);
    }

    // Update source account
    if (account !== undefined) {
      if (!isValidId(account)) {
        return res.status(400).json({
          success: false,
          message: "Invalid source account ID",
        });
      }

      const updatedSourceAccount = await Account.findOne({
        _id: account,
        user: req.user._id,
        isActive: true,
      });

      if (!updatedSourceAccount) {
        return res.status(404).json({
          success: false,
          message: "Account not found",
        });
      }

      transaction.account = account;
    }

    // Get the effective source account
    const sourceAccount = await Account.findOne({
      _id: transaction.account,
      user: req.user._id,
      isActive: true,
    });

    if (!sourceAccount) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    // Credit cards cannot be used for income
    if (transaction.type === "income" && sourceAccount.type === "creditCard") {
      return res.status(400).json({
        success: false,
        message: "Income cannot be added to a credit card account",
      });
    }

    // Validate transfer destination
    if (transaction.type === "transfer") {
      if (toAccount !== undefined) {
        if (!isValidId(toAccount)) {
          return res.status(400).json({
            success: false,
            message: "Invalid destination account ID",
          });
        }

        transaction.toAccount = toAccount;
      }

      if (!transaction.toAccount) {
        return res.status(400).json({
          success: false,
          message: "Destination account is required",
        });
      }

      // Source and destination must be different
      if (transaction.account.toString() === transaction.toAccount.toString()) {
        return res.status(400).json({
          success: false,
          message: "Source and destination accounts cannot be the same",
        });
      }

      // Source cannot be a credit card
      if (sourceAccount.type === "creditCard") {
        return res.status(400).json({
          success: false,
          message: "Credit cards cannot be used as transfer source accounts",
        });
      }

      // Destination must belong to this user and be active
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

    // Validate category for income or expense
    if (transaction.type !== "transfer") {
      if (category !== undefined) {
        if (!isValidId(category)) {
          return res.status(400).json({
            success: false,
            message: "Invalid category ID",
          });
        }

        transaction.category = category;
      }

      // Category must belong to this user and match transaction type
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

      // Update subcategory
      if (subcategory !== undefined) {
        if (subcategory && !isValidId(subcategory)) {
          return res.status(400).json({
            success: false,
            message: "Invalid subcategory ID",
          });
        }

        transaction.subcategory = subcategory || null;
      }

      // Validate selected subcategory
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

    // Check credit limit when updating a credit card expense
    if (transaction.type === "expense" && sourceAccount.type === "creditCard") {
      const [cardBalance] = await getAccountBalances(
        [sourceAccount],
        req.user._id,
        transaction._id,
      );

      if (
        cardBalance.availableCredit !== null &&
        transaction.amount > cardBalance.availableCredit
      ) {
        return res.status(400).json({
          success: false,
          message: `Insufficient available credit. Available credit: ${cardBalance.availableCredit}`,
        });
      }
    }

    // Update description
    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Description must be a string",
        });
      }

      transaction.description = description.trim();
    }

    // Update date
    if (date !== undefined) {
      if (!isValidTransactionDate(date)) {
        return res.status(400).json({
          success: false,
          message: "Invalid transaction date",
        });
      }

      transaction.date = new Date(date);
    }

    await transaction.save();

    return res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    console.error("Update transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating transaction",
    });
  }
};

// Delete a transaction
export const deleteTransaction = async (req, res) => {
  try {
    // Validate transaction ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

    // Find transaction belonging to this user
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

    return res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    console.error("Delete transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting transaction",
    });
  }
};
