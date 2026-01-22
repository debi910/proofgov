import express from "express";
import { authenticate } from "../middleware/auth.js";
import {
  viewAllComplaints,
  viewComplaintDetails
} from "../controllers/oversight.controller.js";

const router = express.Router();

router.get("/complaints", authenticate, viewAllComplaints);
router.get("/complaints/:complaintId", authenticate, viewComplaintDetails);

export default router;
