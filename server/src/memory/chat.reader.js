import Chat from "../models/chat.model.js";

/**
 * Reads last N chats ONLY when needed
 */
export async function readRecentChats(userId, limit = 3) {
  const chats = await Chat.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  if (!chats.length) return "";

  return chats
    .reverse()
    .map(c => `User: ${c.userMessage}\nAI: ${c.aiResponse}`)
    .join("\n");
}
