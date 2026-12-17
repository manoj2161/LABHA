import express from "express";

import {
  createRecurringTransaction,
  getRecurringTransactions,
  getRecurringTransactionById,
  updateRecurringTransaction,
  deleteRecurringTransaction,
} from "../controllers/recurringTransactionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All recurring transaction routes require authentication
router.use(protect);

// Create recurring transaction
router.post("/", createRecurringTransaction);

// Get all recurring transactions
router.get("/", getRecurringTransactions);

// Get single recurring transaction
router.get("/:id", getRecurringTransactionById);

// Update recurring transaction
router.put("/:id", updateRecurringTransaction);

// Deactivate recurring transaction
router.delete("/:id", deleteRecurringTransaction);

export default router;
