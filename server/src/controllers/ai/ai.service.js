// src/ai/ai.service.js
import openai from "./ai.client.js";
import { buildAIContext } from "./context.builder.js";
import Chat from "../models/chat.model.js";

export async function askAI({ userId, message, inputType }) {
  const { preferences, knowledge } = await buildAIContext(userId);

  const prompt = `
User Preferences:
${JSON.stringify(preferences)}

User Knowledge:
${JSON.stringify(knowledge)}

User Question:
${message}
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4,
  });

  const answer = res.choices[0].message.content;

  await Chat.create({
    userId,
    inputType,
    userMessage: message,
    aiResponse: answer,
    usedKnowledgeKeys: knowledge.map((k) => `${k.category}.${k.key}`),
  });

  return answer;
}
