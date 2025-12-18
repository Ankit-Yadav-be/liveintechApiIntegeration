
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getPincodeDetails } from "../controllers/pincodeController.js";

const router = express.Router();

router.get("/:pincode", protect, getPincodeDetails);

export default router;
