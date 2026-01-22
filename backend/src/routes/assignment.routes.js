import express from "express";
import { authenticate } from "../middleware/auth.js";
import {
  assignOfficer,
  assignWorker
} from "../controllers/assignment.controller.js";

const router = express.Router();

// block head assigns officer
router.post("/assign-officer", authenticate, assignOfficer);

// officer assigns worker
router.post("/assign-worker", authenticate, assignWorker);

export default router;
