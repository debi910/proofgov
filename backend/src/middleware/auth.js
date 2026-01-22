import { supabase } from "../config/db.js";

export async function authenticate(req, res, next) {
  const userId = req.headers["x-user-id"];

  if (!userId) {
    return res.status(401).json({ error: "Missing x-user-id header" });
  }

  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (error || !user) {
    return res.status(401).json({ error: "Invalid user" });
  }

  // attach user to request
  req.user = user;
  next();
}
