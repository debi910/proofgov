import { supabase } from "../config/db.js";

// 🧪 MOCK TEST USERS FOR DEVELOPMENT
const mockUsers = {
  '550e8400-e29b-41d4-a716-446655440001': { id: '550e8400-e29b-41d4-a716-446655440001', name: 'Test Citizen', email: 'citizen@proofgov.com', phone: '9876543210', role: 'citizen' },
  '550e8400-e29b-41d4-a716-446655440002': { id: '550e8400-e29b-41d4-a716-446655440002', name: 'Block Head Officer', email: 'blockhead@proofgov.com', phone: '9000000003', role: 'block_head' },
  '550e8400-e29b-41d4-a716-446655440003': { id: '550e8400-e29b-41d4-a716-446655440003', name: 'Test Officer', email: 'officer@proofgov.com', phone: '9000000004', role: 'officer' },
  '550e8400-e29b-41d4-a716-446655440004': { id: '550e8400-e29b-41d4-a716-446655440004', name: 'Field Worker', email: 'worker@proofgov.com', phone: '9000000006', role: 'worker' },
  '550e8400-e29b-41d4-a716-446655440005': { id: '550e8400-e29b-41d4-a716-446655440005', name: 'State Administrator', email: 'admin@proofgov.com', phone: '8888888888', role: 'state_head' }
};

export async function authenticate(req, res, next) {
  const userId = req.headers["x-user-id"];

  if (!userId) {
    return res.status(401).json({ error: "Missing x-user-id header" });
  }

  // Check mock users first (for development/testing)
  if (mockUsers[userId]) {
    req.user = mockUsers[userId];
    return next();
  }

  // Check real users in database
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
