import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getUserController } from "../controllers/userController.js";

const router = express.Router();

router.get("/get-user", authMiddleware, getUserController);

export default router;
