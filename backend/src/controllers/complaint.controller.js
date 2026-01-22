import crypto from "crypto";
import { supabase } from "../config/db.js";
import { ROLES, STATUSES, DEPARTMENTS } from "../config/constants.js";
import { appendPOAC } from "../services/poac.service.js";

// CREATE COMPLAINT (CITIZEN ONLY) with optional photo uploads to Supabase Storage
export async function createComplaint(req, res) {
  try {
    const user = req.user;
    const { department, description, location } = req.body;
    const files = req.files || []; // multiple files support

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
    const photoUrls = [];

    // Upload photos to Supabase Storage if provided
    if (files && files.length > 0) {
      for (const file of files) {
        try {
          const fileName = `complaints/${complaintId}/${Date.now()}-${file.originalname}`;
          const { data, error: uploadError } = await supabase.storage
            .from("complaint-evidence")
            .upload(fileName, file.buffer, {
              contentType: file.mimetype
            });

          if (uploadError) {
            console.warn("Photo upload warning (non-critical):", uploadError.message);
            // Don't fail the complaint creation if photo upload fails
            // Just skip this photo and continue
            continue;
          }

          // Get public URL
          const { data: urlData } = supabase.storage
            .from("complaint-evidence")
            .getPublicUrl(fileName);

          photoUrls.push(urlData.publicUrl);
        } catch (err) {
          console.warn("Error uploading file (non-critical):", err.message);
          // Don't fail the complaint creation - continue without this photo
          continue;
        }
      }
    }

    const complaint = {
      id: complaintId,
      citizen_id: user.id,
      department,
      description,
      location,
      status: STATUSES.SUBMITTED,
      current_owner: null,
      created_at: new Date().toISOString()
    };

    const { error } = await supabase.from("complaints").insert(complaint);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    // Insert photos into media table if any photos were uploaded
    if (photoUrls && photoUrls.length > 0) {
      const mediaRecords = photoUrls.map(url => ({
        complaint_id: complaintId,
        media_url: url,
        media_type: 'image',
        uploaded_at: new Date().toISOString()
      }));

      const { error: mediaError } = await supabase.from("media").insert(mediaRecords);
      if (mediaError) {
        console.error("Error inserting media:", mediaError);
        // Don't fail the complaint creation if media insertion fails
      }
    }
    await appendPOAC({
      complaintId,
      prevHash: null,
      action: "COMPLAINT_CREATED",
      role: user.role
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaintId,
      photoUrls
    });
  } catch (error) {
    console.error("Create complaint error:", error);
    res.status(500).json({ error: error.message });
  }
}

// GET ALL COMPLAINTS (for all stakeholders)
export async function getAllComplaints(req, res) {
  try {
    const { data: complaints, error } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(complaints || []);
  } catch (error) {
    console.error("Get complaints error:", error);
    res.status(500).json({ error: error.message });
  }
}

// GET COMPLAINT BY ID (for all stakeholders)
export async function getComplaintById(req, res) {
  try {
    const { complaintId } = req.params;

    const { data: complaint, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("id", complaintId)
      .single();

    if (error) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    res.json(complaint);
  } catch (error) {
    console.error("Get complaint error:", error);
    res.status(500).json({ error: error.message });
  }
}

// GET CITIZEN'S COMPLAINTS
export async function getMyComplaints(req, res) {
  try {
    const user = req.user;

    if (user.role !== ROLES.CITIZEN) {
      return res.status(403).json({ error: "Only citizens can view their complaints" });
    }

    const { data: complaints, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("citizen_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(complaints || []);
  } catch (error) {
    console.error("Get my complaints error:", error);
    res.status(500).json({ error: error.message });
  }
}
