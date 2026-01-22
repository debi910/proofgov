import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify transporter connection
transporter.verify((error) => {
  if (error) {
    console.error("EMAIL TRANSPORT ERROR:", error);
  } else {
    console.log("✓ Email transporter ready");
  }
});

export async function sendEmailOTP(email, otp) {
  try {
    const info = await transporter.sendMail({
      from: `"ProofGov" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your ProofGov OTP",
      text: `Your ProofGov OTP is ${otp}. It expires in 5 minutes.`
    });

    console.log("✓ OTP Email sent successfully to:", email);
    console.log("  Message ID:", info.messageId);
    return info;
  } catch (error) {
    console.error("✗ Email send failed:", error.message);
    throw error;
  }
}
