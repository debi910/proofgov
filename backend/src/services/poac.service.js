import crypto from "crypto";
import { supabase } from "../config/db.js";

export async function appendPOAC({ complaintId, prevHash, action, role }) {
  const timestamp = new Date().toISOString();
  const raw = `${prevHash || ""}${action}${role}${timestamp}`;
  const hash = crypto.createHash("sha256").update(raw).digest("hex");

  const { error } = await supabase.from("proof_chain").insert({
    complaint_id: complaintId,
    prev_hash: prevHash,
    action,
    role,
    timestamp,
    hash
  });

  if (error) {
    throw new Error("Failed to append POAC");
  }

  return hash;
}
