import { supabase } from "../config/db.js";
import { STATUSES } from "../config/constants.js";
import { appendPOAC } from "./poac.service.js";

export async function escalateComplaint(complaintId) {
  await supabase
    .from("complaints")
    .update({ status: STATUSES.ESCALATED })
    .eq("id", complaintId);

  await appendPOAC({
    complaintId,
    prevHash: null,
    action: "COMPLAINT_ESCALATED",
    role: "system"
  });
}
