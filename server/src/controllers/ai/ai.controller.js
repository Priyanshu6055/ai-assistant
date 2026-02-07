// src/controllers/ai/ai.controller.js
import { askAI, askStream } from "../../ai/ai.service.js";

export const ask = async (req, res) => {
  const { message, mode } = req.body;
  const userId = req.user.id;
  const reply = await askAI({ userId, message, mode });
  res.json({ success: true, response: reply });
};

export const askStreamSSE = async (req, res) => {
  const { message, mode } = req.body;
  const userId = req.user.id;

  // Set headers for SSE
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    await askStream({
      userId,
      message,
      mode,
      onChunk: (chunk) => {
        res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
      },
      onComplete: (fullText) => {
        res.write(`data: ${JSON.stringify({ done: true, fullText })}\n\n`);
        res.end();
      }
    });
  } catch (error) {
    console.error("SSE Controller Error:", error);
    res.write(`data: ${JSON.stringify({ error: "Streaming failed" })}\n\n`);
    res.end();
  }
};
