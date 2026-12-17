import express from "express";

import {
  getFinancialSummary,
  getCategoryBreakdown,
  getMonthlyReport,
} from "../controllers/reportController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All report routes require authentication
router.use(protect);

// Income and expense summary
router.get("/summary", getFinancialSummary);

// Category-wise expense breakdown
router.get("/categories", getCategoryBreakdown);

// Monthly report
router.get("/monthly", getMonthlyReport);

export default router;
