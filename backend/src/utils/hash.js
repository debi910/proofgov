import crypto from "crypto";

export function generateHash(data) {
  return crypto.createHash("sha256").update(JSON.stringify(data)).digest("hex");
}

export function verifyHash(data, hash) {
  return generateHash(data) === hash;
}
