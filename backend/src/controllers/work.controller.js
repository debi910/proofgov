import crypto from "crypto";
import { supabase } from "../config/db.js";
import { ROLES, STATUSES } from "../config/constants.js";
import { appendPOAC } from "../services/poac.service.js";

// WORKER UPLOADS EVIDENCE
export async function uploadEvidence(req, res) {
  const user = req.user;
  const { complaintId, type } = req.body;

  if (user.role !== ROLES.WORKER) {
    return res.status(403).json({ error: "Only worker can upload evidence" });
  }

  if (!["BEFORE", "AFTER"].includes(type)) {
    return res.status(400).json({ error: "Invalid evidence type" });
  }

  if (!req.file) {
    return res.status(400).json({ error: "Image required" });
  }

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", complaintId)
    .single();

  if (!complaint || complaint.status !== STATUSES.IN_PROGRESS) {
    return res.status(400).json({ error: "Complaint not in progress" });
  }

  await supabase.from("media").insert({
    id: crypto.randomUUID(),
    complaint_id: complaintId,
    uploaded_by: user.id,
    role: user.role,
    type,
    path: req.file.path
  });

  await appendPOAC({
    complaintId,
    prevHash: null,
    action: `WORKER_UPLOADED_${type}_IMAGE`,
    role: user.role
  });

  res.json({ message: `${type} image uploaded` });
}

// WORKER MARKS WORK DONE
export async function markWorkDone(req, res) {
  const user = req.user;
  const { complaintId } = req.body;

  if (user.role !== ROLES.WORKER) {
    return res.status(403).json({ error: "Only worker can mark work done" });
  }

  const { data: media } = await supabase
    .from("media")
    .select("*")
    .eq("complaint_id", complaintId)
    .eq("uploaded_by", user.id);

  const hasBefore = media.some(m => m.type === "BEFORE");
  const hasAfter = media.some(m => m.type === "AFTER");

  if (!hasBefore || !hasAfter) {
    return res.status(400).json({
      error: "Before and After images are required"
    });
  }

  await supabase
    .from("complaints")
    .update({ status: STATUSES.WORK_DONE_BY_WORKER })
    .eq("id", complaintId);

  await appendPOAC({
    complaintId,
    prevHash: null,
    action: "WORK_MARKED_DONE",
    role: user.role
  });

  res.json({ message: "Work marked as done by worker" });
}
