import express from "express";

import {
  createRepayment,
  getRepayments,
} from "../controllers/repaymentController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All repayment routes require authentication
router.use(protect);

// Record repayment
router.post("/", createRepayment);

// Get all repayments
router.get("/", getRepayments);

// Get repayments for a specific settlement
// router.get("/settlement/:settlementId", getSettlementRepayments);

export default router;
