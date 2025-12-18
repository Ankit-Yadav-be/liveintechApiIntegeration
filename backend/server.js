import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/authRoutes.js";
import pincodeRoutes from "./src/routes/pincodeRoutes.js";
import ifscRoutes from "./src/routes/ifscRoutes.js";

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/pincode", pincodeRoutes);
app.use("/api/ifsc", ifscRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
