import express from "express";
import { createComplaint } from "../controllers/complaint.controller.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// citizen creates complaint
router.post("/", authenticate, createComplaint);

export default router;
