import { supabase } from "../config/db.js";
import { STATUSES } from "../config/constants.js";
import { escalateComplaint } from "../services/escalation.service.js";

// SYSTEM CHECK (CAN BE CALLED VIA CRON OR MANUAL HIT FOR DEMO)
export async function checkEscalations(req, res) {
  const { data: rejectedComplaints } = await supabase
    .from("complaints")
    .select("id")
    .eq("status", STATUSES.CITIZEN_REJECTED);

  for (const c of rejectedComplaints) {
    await escalateComplaint(c.id);
  }

  res.json({
    message: "Escalation check complete",
    escalated: rejectedComplaints.length
  });
}
