import express from "express";

import {
  createPerson,
  getPeople,
  getPersonById,
  updatePerson,
  deletePerson,
} from "../controllers/personController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All people routes require authentication
router.use(protect);

// Create person
router.post("/", createPerson);

// Get all people
router.get("/", getPeople);

// Get single person
router.get("/:id", getPersonById);

// Update person
router.put("/:id", updatePerson);

// Delete person
router.delete("/:id", deletePerson);

export default router;
