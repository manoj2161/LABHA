import express from "express";

import { getDashboard } from "../controllers/dashboardController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Dashboard requires authentication
router.use(protect);

// Get dashboard summary
router.get("/", getDashboard);

export default router;
