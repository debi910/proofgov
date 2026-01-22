import express from "express";
import { authenticate } from "../middleware/auth.js";
import { upload } from "../services/upload.service.js";
import {
  uploadEvidence,
  markWorkDone
} from "../controllers/work.controller.js";

const router = express.Router();

router.post(
  "/upload",
  authenticate,
  upload.single("image"),
  uploadEvidence
);

router.post(
  "/done",
  authenticate,
  markWorkDone
);

export default router;
