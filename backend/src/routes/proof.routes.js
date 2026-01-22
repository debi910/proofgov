import express from "express";
import { authenticate } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleGuard.js";
import { getProofChain, verifyProofChain } from "../controllers/proof.controller.js";
import { ROLES } from "../config/constants.js";

const router = express.Router();

const adminRoles = [ROLES.BLOCK_HEAD, ROLES.DISTRICT_HEAD, ROLES.STATE_HEAD];

// Get proof chain for a complaint
router.get(
  "/:complaintId",
  authenticate,
  requireRole(...adminRoles),
  getProofChain
);

// Verify proof chain integrity
router.get(
  "/:complaintId/verify",
  authenticate,
  requireRole(...adminRoles),
  verifyProofChain
);

export default router;
