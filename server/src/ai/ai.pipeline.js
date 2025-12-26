import Chat from "../models/chat.model.js";
import { extractSignals } from "../intelligence/chat.signals.js";
import { autoTunePreferences } from "../intelligence/preference.tuner.js";
import { updateKnowledgeScore, inferSatisfaction } from "../intelligence/knowledge.evaluator.js";

export async function postProcessAI({
  userId,
  message,
  aiResponse,
  scope,
  usedKnowledgeKeys = [],
}) {
  const signals = extractSignals(message);

  await Chat.create({
    userId,
    inputType: "text",
    userMessage: message,
    aiResponse,
    usedKnowledgeKeys,
    scope,
    signals,
  });

  await autoTunePreferences(userId, signals);

  const satisfied = inferSatisfaction(message);
  await updateKnowledgeScore(usedKnowledgeKeys, satisfied);
}
