import express from "express";

import {
  getSettings,
  updateSettings,
} from "../controllers/settingsController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All settings routes require authentication
router.use(protect);

// Get user settings
router.get("/", getSettings);

// Update user settings
router.put("/", updateSettings);

export default router;
