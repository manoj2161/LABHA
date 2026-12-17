import express from "express";

import { deleteAccount } from "../controllers/accountDeletionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Account deletion requires authentication
router.use(protect);

// Delete user account
router.delete("/", deleteAccount);

export default router;
