import express from "express";
import { authenticate } from "../middleware/auth.js";
import { upload } from "../services/upload.service.js";
import { uploadEvidence, getAssignedComplaints } from "../controllers/work.controller.js";

const router = express.Router();

// worker uploads evidence/proof photos for a complaint
router.post("/upload-evidence", authenticate, upload.array("photos", 5), uploadEvidence);

// worker views their assigned complaints
router.get("/assigned", authenticate, getAssignedComplaints);

export default router;
