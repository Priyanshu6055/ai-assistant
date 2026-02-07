import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "../routes/auth/auth.routes.js";
import knowledgeRoutes from "../routes/knowledge/knowledge.routes.js";
import aiRoutes from "../routes/ai/ai.routes.js";
import preferenceRoutes from "../routes/preferences/preferences.routes.js";
import chatRoutes from "../routes/chat/chat.routes.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/knowledge", knowledgeRoutes);
app.use("/api/preferences", preferenceRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/chat", chatRoutes);

app.get("/api/health", (_, res) => {
  res.json({ status: "OK" });
});

export default app;
