import { determineContextScope } from "../context/context.scope.js";
import { buildAIContext } from "../context/context.builder.js";
import { buildPrompt } from "./prompt.builder.js";
import { queryLocalLLMChat } from "./ai.client.js";
import { parseLLMResponse } from "./ai.response.parser.js";
import { postProcessAI } from "./ai.pipeline.js";

// 🧠 Memory (separate, plug-in)
import { readRecentChats } from "../memory/chat.reader.js";
import { needsChatHistory } from "../memory/memory.guard.js";
import { saveChatMemory } from "../memory/chat.saver.js";

export async function askAI({ userId, message }) {
  const scope = await determineContextScope(message, userId);

  const { preferences, knowledge } = await buildAIContext(userId, scope);

  // ✅ Read chat ONLY when needed
  const recentChat = needsChatHistory(message)
    ? await readRecentChats(userId)
    : "";

  const prompt = buildPrompt({
    message,
    preferences,
    knowledge,
    scope,
    recentChat,
  });

  const raw = await queryLocalLLMChat({ prompt });
  const response = parseLLMResponse(raw);

  // 🔁 Existing intelligence loop (UNCHANGED)
  await postProcessAI({
    userId,
    message,
    aiResponse: response,
    scope,
    usedKnowledgeKeys: knowledge.map(k => k.key),
  });

  // 🧠 Save long-term memory (NON-BLOCKING)
  saveChatMemory(userId, message);

  return response;
}
