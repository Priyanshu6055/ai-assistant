import { determineContextScope } from "../context/context.scope.js";
import { buildAIContext } from "../context/context.builder.js";
import { buildPrompt } from "./prompt.builder.js";
import { queryLocalLLMChat, queryLocalLLMStream } from "./ai.client.js";
import { parseLLMResponse } from "./ai.response.parser.js";
import { postProcessAI } from "./ai.pipeline.js";
import { executeSystemAction } from "../services/system.service.js";

// 🧠 Memory (separate, plug-in)
import { readRecentChats } from "../memory/chat.reader.js";
import { needsChatHistory } from "../memory/memory.guard.js";
import { saveChatMemory } from "../memory/chat.saver.js";

export async function askAI({ userId, message, mode }) {
  // ⭐ Override scope if mode is AUTOMATION to prioritize tools
  const scope = mode === "AUTOMATION" ? "GENERAL" : await determineContextScope(message, userId);
  console.log(`[askAI] Mode: ${mode}, Scope: ${scope}, Msg: ${message.slice(0, 30)}...`);
  const { preferences, knowledge } = await buildAIContext(userId, scope);
  const recentChat = needsChatHistory(message) ? await readRecentChats(userId) : "";

  const prompt = buildPrompt({
    message,
    preferences,
    knowledge,
    scope,
    recentChat,
    mode, // ⭐ New
  });

  const raw = await queryLocalLLMChat({ prompt });
  const parsed = parseLLMResponse(raw);
  const responseText = parsed.response || "No response";

  // 🛠️ Handle System Actions (Only in AUTOMATION mode)
  if (parsed.actions && parsed.actions.length > 0 && mode === "AUTOMATION") {
    for (const actionData of parsed.actions) {
      executeSystemAction(actionData)
        .catch(err => console.error("Action Error:", err));
    }
  }

  await postProcessAI({
    userId,
    message,
    aiResponse: responseText,
    scope,
    usedKnowledgeKeys: knowledge.map(k => k.key),
  });

  saveChatMemory(userId, message);
  return responseText;
}

export async function askStream({ userId, message, mode, onChunk, onComplete }) {
  // ⭐ Override scope if mode is AUTOMATION to prioritize tools
  const scope = mode === "AUTOMATION" ? "GENERAL" : await determineContextScope(message, userId);
  console.log(`[askStream] Mode: ${mode}, Scope: ${scope}, Msg: ${message.slice(0, 30)}...`);
  const { preferences, knowledge } = await buildAIContext(userId, scope);
  const recentChat = needsChatHistory(message) ? await readRecentChats(userId) : "";

  const prompt = buildPrompt({
    message,
    preferences,
    knowledge,
    scope,
    recentChat,
    mode, // ⭐ New
  });

  let fullResponse = "";

  await queryLocalLLMStream({
    prompt,
    onChunk: (chunk) => {
      fullResponse += chunk;
      onChunk(chunk);
    }
  });

  // Since streaming might return partial JSON, we parse at the end for actions
  const parsed = parseLLMResponse(fullResponse);
  const responseText = parsed.response || fullResponse;

  if (parsed.actions && parsed.actions.length > 0 && mode === "AUTOMATION") {
    for (const actionData of parsed.actions) {
      executeSystemAction(actionData)
        .catch(err => console.error("Action Error:", err));
    }
  }

  await postProcessAI({
    userId,
    message,
    aiResponse: responseText,
    scope,
    usedKnowledgeKeys: knowledge.map(k => k.key),
  });

  saveChatMemory(userId, message);
  if (onComplete) onComplete(responseText);
}
