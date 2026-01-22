import express from "express";
import authRoutes from "./routes/auth.routes.js";
import { authenticate } from "./middleware/auth.js";
import { requireRole } from "./middleware/roleGuard.js";
import complaintRoutes from "./routes/complaint.routes.js";
import assignmentRoutes from "./routes/assignment.routes.js";
import workRoutes from "./routes/work.routes.js";
import closureRoutes from "./routes/closure.routes.js";
import escalationRoutes from "./routes/escalation.routes.js";
import oversightRoutes from "./routes/oversight.routes.js";
import proofRoutes from "./routes/proof.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "ProofGov Backend"
  });
});

// auth routes
app.use("/auth", authRoutes);
app.use("/complaints", complaintRoutes);
app.use("/assignments", assignmentRoutes);
app.use("/work", workRoutes);
app.use("/closure", closureRoutes);
app.use("/escalation", escalationRoutes);
app.use("/oversight", oversightRoutes);
app.use("/proof", proofRoutes);

// TEMP test route (for Step 6)
app.get(
  "/_test/protected",
  authenticate,
  requireRole("citizen"),
  (req, res) => {
    res.json({
      message: "Access granted",
      user: {
        id: req.user.id,
        role: req.user.role
      }
    });
  }
);

// ✅ THIS LINE IS REQUIRED
export default app;
