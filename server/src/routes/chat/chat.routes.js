import express from "express";
import { auth } from "../../middleware/auth.middleware.js";
import Chat from "../../models/chat.model.js";

const router = express.Router();
router.use(auth);

router.get("/history", async (req, res) => {
  const chats = await Chat.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .limit(50);

  res.json({ success: true, data: chats });
});

export default router;
