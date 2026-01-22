import crypto from "crypto";
import { supabase } from "../config/db.js";
import { ROLES, STATUSES } from "../config/constants.js";
import { appendPOAC } from "../services/poac.service.js";

// WORKER UPLOADS EVIDENCE TO SUPABASE STORAGE
export async function uploadEvidence(req, res) {
  try {
    const user = req.user;
    const { complaintId } = req.body;
    const files = req.files || [];

    if (user.role !== ROLES.WORKER) {
      return res.status(403).json({ error: "Only worker can upload evidence" });
    }

    if (!complaintId || !files.length) {
      return res.status(400).json({ error: "Complaint ID and photos required" });
    }

    const { data: complaint } = await supabase
      .from("complaints")
      .select("*")
      .eq("id", complaintId)
      .single();

    if (!complaint) {
      return res.status(400).json({ error: "Complaint not found" });
    }

    const photoUrls = [];

    // Upload each file to Supabase Storage
    for (const file of files) {
      try {
        const fileName = `evidence/${complaintId}/${user.id}/${Date.now()}-${file.originalname}`;
        const { data, error: uploadError } = await supabase.storage
          .from("complaint-evidence")
          .upload(fileName, file.buffer, {
            contentType: file.mimetype
          });

        if (uploadError) {
          console.error("Evidence upload error:", uploadError);
          return res.status(500).json({ error: `Failed to upload evidence: ${uploadError.message}` });
        }

        // Get public URL
        const { data: urlData } = supabase.storage
          .from("complaint-evidence")
          .getPublicUrl(fileName);

        photoUrls.push(urlData.publicUrl);

        // Store evidence metadata in database
        await supabase.from("evidence").insert({
          id: crypto.randomUUID(),
          complaint_id: complaintId,
          uploaded_by: user.id,
          role: user.role,
          photo_url: urlData.publicUrl,
          created_at: new Date().toISOString()
        });
      } catch (err) {
        console.error("Error uploading evidence file:", err);
        return res.status(500).json({ error: "Failed to upload evidence" });
      }
    }

    // Update complaint status
    await supabase
      .from("complaints")
      .update({ status: STATUSES.WORK_DONE_BY_WORKER })
      .eq("id", complaintId);

    // POAC entry
    await appendPOAC({
      complaintId,
      prevHash: null,
      action: "WORKER_UPLOADED_EVIDENCE",
      role: user.role
    });

    res.json({
      message: "Evidence uploaded successfully",
      photoUrls,
      complaintId
    });
  } catch (error) {
    console.error("Upload evidence error:", error);
    res.status(500).json({ error: error.message });
  }
}

// GET WORKER'S ASSIGNED COMPLAINTS
export async function getAssignedComplaints(req, res) {
  try {
    const user = req.user;

    if (user.role !== ROLES.WORKER) {
      return res.status(403).json({ error: "Only workers can view assigned complaints" });
    }

    const { data: complaints, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("assigned_worker_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(complaints || []);
  } catch (error) {
    console.error("Get assigned complaints error:", error);
    res.status(500).json({ error: error.message });
  }
}
