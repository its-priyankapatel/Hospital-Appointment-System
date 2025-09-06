import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  bookAppointmentController,
  CancelAppointmentController,
  FetchBookedAppointmentController,
} from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/book-appointment", authMiddleware, bookAppointmentController);
router.post("/cancle-appointment", authMiddleware, CancelAppointmentController);
router.get(
  "/fetch/booked-appointment",
  authMiddleware,
  FetchBookedAppointmentController
);

export default router;
