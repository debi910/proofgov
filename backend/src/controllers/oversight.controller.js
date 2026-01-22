import { supabase } from "../config/db.js";
import { ROLES } from "../config/constants.js";

const ALLOWED_ROLES = [
  ROLES.BLOCK_HEAD,
  ROLES.DISTRICT_HEAD,
  ROLES.STATE_HEAD
];

// VIEW ALL COMPLAINTS (READ ONLY)
export async function viewAllComplaints(req, res) {
  const user = req.user;

  if (!ALLOWED_ROLES.includes(user.role)) {
    return res.status(403).json({ error: "Read-only access denied" });
  }

  const { data, error } = await supabase
    .from("complaints")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
}

// VIEW FULL COMPLAINT TRACE
export async function viewComplaintDetails(req, res) {
  const user = req.user;
  const { complaintId } = req.params;

  if (!ALLOWED_ROLES.includes(user.role)) {
    return res.status(403).json({ error: "Read-only access denied" });
  }

  const { data: complaint } = await supabase
    .from("complaints")
    .select("*")
    .eq("id", complaintId)
    .single();

  const { data: proof } = await supabase
    .from("proof_chain")
    .select("*")
    .eq("complaint_id", complaintId)
    .order("timestamp");

  const { data: media } = await supabase
    .from("media")
    .select("*")
    .eq("complaint_id", complaintId);

  res.json({
    complaint,
    proof_chain: proof,
    media
  });
}
