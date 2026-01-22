import { supabase } from "../config/db.js";
import { ROLES, STATUSES } from "../config/constants.js";
import { appendPOAC } from "../services/poac.service.js";

// BLOCK HEAD → ASSIGN OFFICER
export async function assignOfficer(req, res) {
  const { complaintId, officerId } = req.body;
  const user = req.user;

  if (user.role !== ROLES.BLOCK_HEAD) {
    return res.status(403).json({ error: "Only block_head can assign officer" });
  }

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", complaintId)
    .single();

  if (!complaint || complaint.status !== STATUSES.SUBMITTED) {
    return res.status(400).json({ error: "Complaint not assignable" });
  }

  await supabase
    .from("complaints")
    .update({
      current_owner: officerId,
      status: STATUSES.ASSIGNED
    })
    .eq("id", complaintId);

  await appendPOAC({
    complaintId,
    prevHash: null,
    action: "ASSIGNED_TO_OFFICER",
    role: user.role
  });

  res.json({ message: "Officer assigned" });
}

// OFFICER → ASSIGN WORKER
export async function assignWorker(req, res) {
  const { complaintId, workerId } = req.body;
  const user = req.user;

  if (user.role !== ROLES.OFFICER) {
    return res.status(403).json({ error: "Only officer can assign worker" });
  }

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", complaintId)
    .single();

  if (!complaint || complaint.status !== STATUSES.ASSIGNED) {
    return res.status(400).json({ error: "Complaint not assignable to worker" });
  }

  await supabase
    .from("complaints")
    .update({
      current_owner: workerId,
      assigned_worker_id: workerId,
      status: STATUSES.IN_PROGRESS
    })
    .eq("id", complaintId);

  await appendPOAC({
    complaintId,
    prevHash: null,
    action: "ASSIGNED_TO_WORKER",
    role: user.role
  });

  res.json({ message: "Worker assigned" });
}
