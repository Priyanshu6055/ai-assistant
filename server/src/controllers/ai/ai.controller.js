// src/controllers/ai/ai.controller.js
import { askAI } from "../../ai/ai.service.js";

export const ask = async (req, res) => {
  const answer = await askAI({
    userId: req.user.id,
    message: req.body.message,
    inputType: req.body.inputType || "text"
  });

  res.json({ success: true, data: answer });
};
