import express from "express";
import { createComplaint, getAllComplaints, getComplaintById, getMyComplaints } from "../controllers/complaint.controller.js";
import { authenticate } from "../middleware/auth.js";
import { upload } from "../services/upload.service.js";

const router = express.Router();

// citizen creates complaint with optional photo uploads
router.post("/", authenticate, upload.array("images", 3), createComplaint);

// get all complaints (for all stakeholders to view)
router.get("/", authenticate, getAllComplaints);

// get citizen's own complaints (must be before /:id to avoid route conflict)
router.get("/my", authenticate, getMyComplaints);

// get specific complaint details
router.get("/:id", authenticate, getComplaintById);

export default router;
