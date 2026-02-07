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

  // 🧠 Auto-Learn: Extract & Save generic facts
  try {
    // Lazy load to avoid circular deps if any
    const { extractPersonalFact } = await import("../memory/memory.extractor.js");
    const { saveToKnowledge } = await import("../memory/knowledge.saver.js"); // We need to create/use this

    const fact = await extractPersonalFact(message);
    if (fact) {
      console.log("🧠 New Memory Discovered:", fact);
      await saveToKnowledge(userId, fact);
    }
  } catch (err) {
    console.error("Memory Pipeline Error:", err);
  }

  const satisfied = inferSatisfaction(message);
  await updateKnowledgeScore(usedKnowledgeKeys, satisfied);
}
