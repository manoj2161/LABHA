import express from "express";

import {
  createBudget,
  getBudgets,
  getBudgetById,
  updateBudget,
  deleteBudget,
} from "../controllers/budgetController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All budget routes require authentication
router.use(protect);

// Create budget
router.post("/", createBudget);

// Get all budgets
router.get("/", getBudgets);

// Get single budget
router.get("/:id", getBudgetById);

// Update budget
router.put("/:id", updateBudget);

// Delete budget
router.delete("/:id", deleteBudget);

export default router;
