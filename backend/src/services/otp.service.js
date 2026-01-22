import { supabase } from "../config/db.js";
import { sendEmailOTP } from "./email.service.js";

const otpStore = new Map();

export async function sendOTP(userId) {
  try {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP in memory
    otpStore.set(userId, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes
    });

    console.log(`\n📧 Sending OTP for user: ${userId}`);
    console.log(`   OTP: ${otp}`);

    // Fetch user email from database
    const { data: user, error } = await supabase
      .from("users")
      .select("email")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("   Error fetching user:", error.message);
    }

    // Send email if available
    if (user?.email) {
      try {
        await sendEmailOTP(user.email, otp);
        console.log(`✓ OTP delivery: Email to ${user.email}\n`);
      } catch (emailError) {
        console.error("   Email failed:", emailError.message);
        console.log(`   Fallback: OTP = ${otp}\n`);
      }
    } else {
      console.log(`   No email set. OTP = ${otp}\n`);
    }
  } catch (error) {
    console.error("OTP generation error:", error);
    throw error;
  }
}

export function verifyOTP(userId, inputOtp) {
  const record = otpStore.get(userId);

  if (!record) {
    console.log(`✗ OTP verification failed: No OTP found for user ${userId}`);
    return false;
  }

  if (Date.now() > record.expiresAt) {
    console.log(`✗ OTP verification failed: OTP expired for user ${userId}`);
    otpStore.delete(userId);
    return false;
  }

  const isValid = record.otp === inputOtp;
  if (isValid) {
    console.log(`✓ OTP verified successfully for user ${userId}`);
    otpStore.delete(userId);
  } else {
    console.log(`✗ OTP verification failed: Invalid OTP for user ${userId}`);
  }

  return isValid;
}
