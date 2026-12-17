import express from "express";

import { createBackup } from "../controllers/backupController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All backup routes require authentication
router.use(protect);

// Download user data backup
router.get("/", createBackup);

export default router;
