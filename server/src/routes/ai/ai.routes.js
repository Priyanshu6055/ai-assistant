import express from "express";
import { ask, askStreamSSE } from "../../controllers/ai/ai.controller.js";
import { auth } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/ask", auth, ask);
router.post("/ask-stream", auth, askStreamSSE);

export default router;
