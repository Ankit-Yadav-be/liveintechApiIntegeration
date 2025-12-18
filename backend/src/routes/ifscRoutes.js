import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getIfscDetails } from "../controllers/ifscController.js";

const router = express.Router();

router.get("/:ifsc", protect, getIfscDetails);

export default router;
