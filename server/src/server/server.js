// src/server/server.js

import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ---------- Resolve project root (Windows safe) ----------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "../../");

// ---------- Load .env from project root ----------
dotenv.config({ path: path.join(rootDir, ".env") });

// ---------- Debug (keep for now) ----------
console.log("ENV CHECK → OPENAI:", process.env.OPENAI_API_KEY);

// ---------- App imports (AFTER env loaded) ----------
import app from "../app/app.js";
import connectDB from "../config/db.js";

const PORT = process.env.PORT || 5000;

// ---------- Start server ----------
(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
})();
