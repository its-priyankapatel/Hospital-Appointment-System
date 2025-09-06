import express from "express";
import {
  RegisterController,
  LoginController,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", RegisterController);
router.post("/login", authMiddleware, LoginController);

export default router;
