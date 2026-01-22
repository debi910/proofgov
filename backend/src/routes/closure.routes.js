import express from "express";
import { authenticate } from "../middleware/auth.js";
import {
  requestCitizenVerification,
  submitCitizenDecision
} from "../controllers/closure.controller.js";

const router = express.Router();

router.post("/request", authenticate, requestCitizenVerification);
router.post("/decision", authenticate, submitCitizenDecision);

export default router;
