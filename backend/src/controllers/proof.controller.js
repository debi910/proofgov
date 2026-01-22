import { supabase } from "../config/db.js";
import { ROLES } from "../config/constants.js";

const ALLOWED_ROLES = [
  ROLES.BLOCK_HEAD,
  ROLES.DISTRICT_HEAD,
  ROLES.STATE_HEAD
];

// GET PROOF CHAIN FOR A COMPLAINT
export async function getProofChain(req, res) {
  const user = req.user;
  const { complaintId } = req.params;

  if (!ALLOWED_ROLES.includes(user.role)) {
    return res.status(403).json({ error: "Insufficient role for proof chain access" });
  }

  try {
    const { data: proofChain, error } = await supabase
      .from("proof_chain")
      .select("*")
      .eq("complaint_id", complaintId)
      .order("timestamp", { ascending: true });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json({
      complaintId,
      proofCount: proofChain?.length || 0,
      chain: proofChain || []
    });
  } catch (error) {
    console.error("Error fetching proof chain:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

// VERIFY PROOF CHAIN INTEGRITY
export async function verifyProofChain(req, res) {
  const user = req.user;
  const { complaintId } = req.params;

  if (!ALLOWED_ROLES.includes(user.role)) {
    return res.status(403).json({ error: "Insufficient role for verification" });
  }

  try {
    const { data: proofChain, error } = await supabase
      .from("proof_chain")
      .select("*")
      .eq("complaint_id", complaintId)
      .order("timestamp", { ascending: true });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    // Verify chain integrity (basic check)
    let isValid = true;
    let errorDetails = [];

    if (!proofChain || proofChain.length === 0) {
      return res.json({
        complaintId,
        chainValid: false,
        reason: "No proof chain found"
      });
    }

    for (let i = 0; i < proofChain.length; i++) {
      const current = proofChain[i];
      if (i > 0) {
        const previous = proofChain[i - 1];
        // Check if prev_hash matches previous entry's hash
        if (current.prev_hash !== previous.hash) {
          isValid = false;
          errorDetails.push(`Entry ${i}: Hash mismatch with previous entry`);
        }
      }
    }

    res.json({
      complaintId,
      chainValid: isValid,
      totalEntries: proofChain.length,
      errors: errorDetails
    });
  } catch (error) {
    console.error("Error verifying proof chain:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
