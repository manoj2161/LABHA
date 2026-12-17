import express from "express";

import {
  createSettlement,
  getSettlements,
  getSettlementById,
  updateSettlement,
  deleteSettlement,
} from "../controllers/settlementController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All settlement routes require authentication
router.use(protect);

// Create settlement
router.post("/", createSettlement);

// Get all settlements
router.get("/", getSettlements);

// Get single settlement
router.get("/:id", getSettlementById);

// Update settlement
router.put("/:id", updateSettlement);

// Delete settlement
router.delete("/:id", deleteSettlement);

export default router;
