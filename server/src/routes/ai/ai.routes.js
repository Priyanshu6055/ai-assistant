import express from "express";
import auth from "../../middleware/auth.middleware.js";
import { ask } from "../../controllers/ai/ai.controller.js";

const router = express.Router();

router.post("/ask", auth, ask);

export default router;
