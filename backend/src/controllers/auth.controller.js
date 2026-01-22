import crypto from "crypto";
import { supabase } from "../config/db.js";
import { ROLES } from "../config/constants.js";
import { sendOTP, verifyOTP } from "../services/otp.service.js";

// LOGIN / REGISTER
export async function login(req, res) {
  try {
    const { phone, role, email } = req.body;

    console.log("LOGIN REQUEST:", { phone, role, email });

    if (!phone || !role) {
      return res.status(400).json({ error: "phone and role are required" });
    }

    if (!Object.values(ROLES).includes(role)) {
      return res.status(400).json({ error: "invalid role" });
    }

    const phoneHash = crypto
      .createHash("sha256")
      .update(phone)
      .digest("hex");

    console.log("PHONE_HASH:", phoneHash);

    let { data: user, error: fetchError } = await supabase
      .from("users")
      .select("*")
      .eq("phone_hash", phoneHash)
      .single();

    console.log("USER FETCH RESULT:", { user, error: fetchError?.message });

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("DATABASE ERROR:", fetchError);
      return res.status(500).json({ error: fetchError.message });
    }

    if (!user) {
      console.log("NEW USER - CREATING...");
      const newUser = {
        id: crypto.randomUUID(),
        role,
        phone_hash: phoneHash,
        email: email || null
      };

      const { data, error } = await supabase
        .from("users")
        .insert(newUser)
        .select()
        .single();

      if (error) {
        console.error("USER INSERT ERROR:", error);
        return res.status(500).json({ error: error.message });
      }

      user = data;
      console.log("NEW USER CREATED:", user.id);
    } else if (email && !user.email) {
      // Update email if provided and not set
      console.log("UPDATING USER EMAIL...");
      await supabase
        .from("users")
        .update({ email })
        .eq("id", user.id);
      user.email = email;
    }

    console.log("SENDING OTP FOR USER:", user.id);
    await sendOTP(user.id);

    res.json({
      message: "OTP sent",
      userId: user.id,
      email: user.email
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ error: error.message });
  }
}

// VERIFY OTP
export async function verify(req, res) {
  try {
    const { userId, otp } = req.body;

    if (!userId || !otp) {
      return res.status(400).json({ error: "userId and otp are required" });
    }

    if (!verifyOTP(userId, otp)) {
      return res.status(401).json({ error: "Invalid or expired OTP" });
    }

    res.json({
      message: "Authentication successful",
      userId
    });
  } catch (error) {
    console.error("Verify error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
