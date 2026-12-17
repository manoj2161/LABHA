import express from "express";

import { changePassword } from "../controllers/passwordController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Password routes require authentication
router.use(protect);

// Change password
router.put("/change", changePassword);

export default router;
