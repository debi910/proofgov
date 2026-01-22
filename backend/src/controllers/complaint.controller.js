import crypto from "crypto";
import { supabase } from "../config/db.js";
import { ROLES, STATUSES, DEPARTMENTS } from "../config/constants.js";
import { appendPOAC } from "../services/poac.service.js";

// CREATE COMPLAINT (CITIZEN ONLY)
export async function createComplaint(req, res) {
  const user = req.user;
  const { department, description, location } = req.body;

  if (user.role !== ROLES.CITIZEN) {
    return res.status(403).json({ error: "Only citizen can create complaints" });
  }

  if (!DEPARTMENTS.includes(department)) {
    return res.status(400).json({ error: "Invalid department" });
  }

  if (!description || !location) {
    return res.status(400).json({ error: "Description and location required" });
  }

  const complaintId = crypto.randomUUID();

  const complaint = {
    id: complaintId,
    citizen_id: user.id,
    department,
    description,
    location,
    status: STATUSES.SUBMITTED,
    current_owner: null
  };

  const { error } = await supabase.from("complaints").insert(complaint);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  // POAC entry
  await appendPOAC({
    complaintId,
    prevHash: null,
    action: "COMPLAINT_CREATED",
    role: user.role
  });

  res.status(201).json({
    message: "Complaint submitted successfully",
    complaintId
  });
}
