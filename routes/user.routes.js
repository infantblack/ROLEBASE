import express from "express";

import authenticate from "../middleware/auth.middleware.js";
import authorizeRoles from "../middleware/role.middleware.js";

import {
  createUser,
  getUsers,
  getUserById,
  updateUserPut,
  updateUserPatch,
  deleteUser,
} from "../controllers/user.controller.js";

const router = express.Router();

/**
 * CREATE USER
 * ADMIN, MANAGER
 */
router.post("/", authenticate, authorizeRoles("ADMIN", "MANAGER"), createUser);

/**
 * GET ALL USERS
 * ADMIN, MANAGER
 */
router.get("/", authenticate, authorizeRoles("ADMIN", "MANAGER"), getUsers);

/**
 * GET USER BY ID
 * ADMIN, MANAGER
 */
router.get(
  "/:id",
  authenticate,
  authorizeRoles("ADMIN", "MANAGER"),
  getUserById
);

/**
 * FULL UPDATE (PUT)
 * ADMIN only
 */
router.put("/:id", authenticate, authorizeRoles("ADMIN"), updateUserPut);

/**
 * PARTIAL UPDATE (PATCH)
 * ADMIN only
 */
router.patch("/:id", authenticate, authorizeRoles("ADMIN"), updateUserPatch);

/**
 * DELETE USER
 * ADMIN only
 */
router.delete("/:id", authenticate, authorizeRoles("ADMIN"), deleteUser);

export default router;
