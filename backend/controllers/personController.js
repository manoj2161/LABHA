import mongoose from "mongoose";
import Person from "../models/Person.js";

// Validate MongoDB ID
const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Validate person name
const isValidName = (name) => {
  return typeof name === "string" && name.trim().length >= 2;
};

// Validate optional string fields
const isValidOptionalString = (value) => {
  return value === undefined || typeof value === "string";
};

// Create a person
export const createPerson = async (req, res) => {
  try {
    const { name, phone, email, notes } = req.body;

    // Validate name
    if (!isValidName(name)) {
      return res.status(400).json({
        success: false,
        message: "Person name must contain at least 2 characters",
      });
    }

    // Validate optional fields
    if (
      !isValidOptionalString(phone) ||
      !isValidOptionalString(email) ||
      !isValidOptionalString(notes)
    ) {
      return res.status(400).json({
        success: false,
        message: "Phone, email, and notes must be strings",
      });
    }

    // Validate email format if provided
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
    }

    const person = await Person.create({
      user: req.user._id,
      name: name.trim(),
      phone: phone?.trim() || "",
      email: email?.trim() || "",
      notes: notes?.trim() || "",
    });

    return res.status(201).json({
      success: true,
      message: "Person created successfully",
      person,
    });
  } catch (error) {
    console.error("Creating person error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating person",
    });
  }
};

// Get all people
export const getPeople = async (req, res) => {
  try {
    const people = await Person.find({
      user: req.user._id,
      isActive: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: people.length,
      people,
    });
  } catch (error) {
    console.error("Fetching people error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching people",
    });
  }
};

// Get a single person
export const getPersonById = async (req, res) => {
  try {
    // Validate person ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid person ID",
      });
    }

    const person = await Person.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!person) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    return res.status(200).json({
      success: true,
      person,
    });
  } catch (error) {
    console.error("Fetching person error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching person",
    });
  }
};

// Update a person
export const updatePerson = async (req, res) => {
  try {
    // Validate person ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid person ID",
      });
    }

    const person = await Person.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!person) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    const { name, phone, email, notes } = req.body;

    // Validate name if provided
    if (name !== undefined) {
      if (!isValidName(name)) {
        return res.status(400).json({
          success: false,
          message: "Person name must contain at least 2 characters",
        });
      }

      person.name = name.trim();
    }

    // Validate phone
    if (phone !== undefined) {
      if (!isValidOptionalString(phone)) {
        return res.status(400).json({
          success: false,
          message: "Phone must be a string",
        });
      }

      person.phone = phone.trim();
    }

    // Validate email
    if (email !== undefined) {
      if (!isValidOptionalString(email)) {
        return res.status(400).json({
          success: false,
          message: "Email must be a string",
        });
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
          success: false,
          message: "Invalid email address",
        });
      }

      person.email = email.trim();
    }

    // Validate notes
    if (notes !== undefined) {
      if (!isValidOptionalString(notes)) {
        return res.status(400).json({
          success: false,
          message: "Notes must be a string",
        });
      }

      person.notes = notes.trim();
    }

    await person.save();

    return res.status(200).json({
      success: true,
      message: "Person updated successfully",
      person,
    });
  } catch (error) {
    console.error("Updating person error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating person",
    });
  }
};

// Soft delete a person
export const deletePerson = async (req, res) => {
  try {
    // Validate person ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid person ID",
      });
    }

    const person = await Person.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true,
    });

    if (!person) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    person.isActive = false;

    await person.save();

    return res.status(200).json({
      success: true,
      message: "Person deleted successfully",
    });
  } catch (error) {
    console.error("Deleting person error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting person",
    });
  }
};
