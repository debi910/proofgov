import express from "express";
import { checkEscalations } from "../controllers/escalation.controller.js";

const router = express.Router();

// demo trigger
router.post("/run", checkEscalations);

export default router;
