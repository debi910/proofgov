import { createClient } from "@supabase/supabase-js";

const supabaseAuth = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export async function sendEmailOTP(email) {
  const { error } = await supabaseAuth.auth.signInWithOtp({
    email
  });

  if (error) throw error;
}

export async function verifyEmailOTP(email, token) {
  const { data, error } = await supabaseAuth.auth.verifyOtp({
    email,
    token,
    type: "email"
  });

  if (error) throw error;
  return data;
}
