import mongoose from "mongoose";
import User from "../models/User.model.js";

const ALLOWED_ROLES = ["ADMIN", "MANAGER", "EDITOR", "USER"];

/**
 * Utility: validate roles
 */
const validateRoles = (roles) => {
  if (!Array.isArray(roles)) {
    return "Roles must be an array";
  }

  if (roles.length === 0 || roles.length > 2) {
    return "User must have 1 or 2 roles only";
  }

  const invalidRole = roles.find((role) => !ALLOWED_ROLES.includes(role));

  if (invalidRole) {
    return `Invalid role: ${invalidRole}`;
  }

  return null;
};

/**
 * CREATE USER
 * ADMIN, MANAGER
 */
export const createUser = async (req, res) => {
  try {
    const { roles } = req.body;

    if (roles) {
      const error = validateRoles(roles);
      if (error) {
        return res.status(400).json({ message: error });
      }
    }

    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to create user" });
  }
};

/**
 * GET ALL USERS
 * ADMIN, MANAGER
 */
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-__v");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

/**
 * GET USER BY ID
 * ADMIN, MANAGER
 */
export const getUserById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await User.findById(id).select("-__v");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
};

/**
 * FULL UPDATE (PUT)
 * ADMIN only
 */
export const updateUserPut = async (req, res) => {
  const { id } = req.params;
  const { roles } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  if (roles) {
    const error = validateRoles(roles);
    if (error) {
      return res.status(400).json({ message: error });
    }
  }

  const user = await User.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
};

/**
 * PARTIAL UPDATE (PATCH)
 * ADMIN only
 */
export const updateUserPatch = async (req, res) => {
  const { id } = req.params;
  const { roles } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  if (roles) {
    const error = validateRoles(roles);
    if (error) {
      return res.status(400).json({ message: error });
    }
  }

  const user = await User.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
};

/**
 * DELETE USER
 * ADMIN only
 */
export const deleteUser = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(204).send();
};
