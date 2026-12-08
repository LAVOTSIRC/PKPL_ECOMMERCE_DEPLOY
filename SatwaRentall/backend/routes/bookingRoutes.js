// routes/bookingRoutes.js
import express from "express";
import {
  createBooking,
  checkAvailability,
  getMyBookings,
  getAllBookings,
  markPaid,
  getActiveBookings,
} from "../controllers/bookingController.js";
import { authMiddleware, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/active", getActiveBookings);        // public
router.get("/availability", checkAvailability);  // public schedule/stock check
router.post("/", authMiddleware, createBooking);
router.get("/me", authMiddleware, getMyBookings);
router.get("/all", authMiddleware, adminOnly, getAllBookings);
router.patch("/:id/pay", authMiddleware, markPaid);

export default router;
