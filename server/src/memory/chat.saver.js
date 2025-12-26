import Knowledge from "../models/knowledge.model.js";

/**
 * Saves ONLY meaningful personal facts
 */
export function extractMemory(message = "") {
  const m = message.toLowerCase();

  if (m.startsWith("i like") || m.startsWith("i prefer")) {
    return { category: "profile", value: message };
  }

  if (m.includes("my project") || m.includes("my deadline")) {
    return { category: "work", value: message };
  }

  return null;
}

export async function saveChatMemory(userId, message) {
  const memory = extractMemory(message);
  if (!memory) return;

  await Knowledge.create({
    userId,
    category: memory.category,
    key: `chat_memory_${Date.now()}`,
    value: memory.value,
    priority: 1
  });
}
