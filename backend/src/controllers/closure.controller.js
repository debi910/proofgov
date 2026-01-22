import { supabase } from "../config/db.js";
import { ROLES, STATUSES } from "../config/constants.js";
import { sendOTP, verifyOTP } from "../services/otp.service.js";
import { appendPOAC } from "../services/poac.service.js";

// SYSTEM TRIGGERS OTP TO CITIZEN
export async function requestCitizenVerification(req, res) {
  const user = req.user;
  const { complaintId } = req.body;

  if (user.role !== ROLES.CITIZEN) {
    return res.status(403).json({ error: "Only citizen can verify closure" });
  }

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", complaintId)
    .single();

  if (!complaint || complaint.status !== STATUSES.WORK_DONE_BY_WORKER) {
    return res.status(400).json({ error: "Complaint not ready for verification" });
  }

  if (complaint.citizen_id !== user.id) {
    return res.status(403).json({ error: "Not your complaint" });
  }

  await supabase
    .from("complaints")
    .update({ status: STATUSES.AWAITING_CITIZEN_VERIFICATION })
    .eq("id", complaintId);

  sendOTP(user.id);

  await appendPOAC({
    complaintId,
    prevHash: null,
    action: "CITIZEN_OTP_SENT",
    role: user.role
  });

  res.json({ message: "OTP sent to citizen (mock)" });
}

// CITIZEN ACCEPTS OR REJECTS
export async function submitCitizenDecision(req, res) {
  const user = req.user;
  const { complaintId, otp, decision } = req.body;

  if (user.role !== ROLES.CITIZEN) {
    return res.status(403).json({ error: "Only citizen can decide closure" });
  }

  if (!["ACCEPT", "REJECT"].includes(decision)) {
    return res.status(400).json({ error: "Invalid decision" });
  }

  if (!verifyOTP(user.id, otp)) {
    return res.status(401).json({ error: "Invalid or expired OTP" });
  }

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", complaintId)
    .single();

  if (!complaint || complaint.status !== STATUSES.AWAITING_CITIZEN_VERIFICATION) {
    return res.status(400).json({ error: "Complaint not awaiting verification" });
  }

  if (complaint.citizen_id !== user.id) {
    return res.status(403).json({ error: "Not your complaint" });
  }

  const newStatus =
    decision === "ACCEPT"
      ? STATUSES.CLOSED_BY_CITIZEN
      : STATUSES.CITIZEN_REJECTED;

  await supabase
    .from("complaints")
    .update({ status: newStatus })
    .eq("id", complaintId);

  await appendPOAC({
    complaintId,
    prevHash: null,
    action:
      decision === "ACCEPT"
        ? "CITIZEN_ACCEPTED_CLOSURE"
        : "CITIZEN_REJECTED_CLOSURE",
    role: user.role
  });

  res.json({ message: `Citizen ${decision.toLowerCase()}ed the resolution` });
}
