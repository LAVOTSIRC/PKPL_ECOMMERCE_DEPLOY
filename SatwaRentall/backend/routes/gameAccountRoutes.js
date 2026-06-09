import express from "express";
import {
  getGameAccounts,
  getGameAccountById,
  createGameAccount,
  updateGameAccount,
  deleteGameAccount,
} from "../controllers/gameAccountController.js";

import { authMiddleware, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getGameAccounts);
router.get("/:id", getGameAccountById);

// Admin routes
router.post("/", authMiddleware, adminOnly, createGameAccount);
router.put("/:id", authMiddleware, adminOnly, updateGameAccount);
router.delete("/:id", authMiddleware, adminOnly, deleteGameAccount);

export default router;
