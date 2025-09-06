import express from "express";
import dotenv from "dotenv";
import { ConnectDB } from "./config/db.js";
import authRoutes from "./Routes/authRoutes.js";
import userRoutes from "./Routes/userRoutes.js";
import appointmentRoutes from "./Routes/appointmentRoutes.js";

const app = express();
ConnectDB();

app.use(express.json());

dotenv.config();

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/appointment", appointmentRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server Connected sucessfully");
});
