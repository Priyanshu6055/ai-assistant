import crypto from "crypto";

// MUST be 32 characters (for AES-256)
const SECRET_KEY = process.env.DATA_SECRET || "12345678901234567890123456789012";
const IV_LENGTH = 16;

// Encrypt text or JSON
export function encryptData(data) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_KEY),
    iv
  );

  const text =
    typeof data === "string" ? data : JSON.stringify(data);

  let encrypted = cipher.update(text, "utf8");
  encrypted = Buffer.concat([encrypted, cipher.final()]);

  return iv.toString("hex") + ":" + encrypted.toString("hex");
}

// Decrypt text or JSON
export function decryptData(encryptedData) {
  const [ivHex, encryptedHex] = encryptedData.split(":");

  const iv = Buffer.from(ivHex, "hex");
  const encryptedText = Buffer.from(encryptedHex, "hex");

  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_KEY),
    iv
  );

  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);

  const text = decrypted.toString("utf8");

  // Try JSON parse, fallback to string
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
