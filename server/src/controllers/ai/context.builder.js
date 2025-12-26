// src/ai/context.builder.js
import Knowledge from "../models/knowledge.model.js";
import AiPreference from "../models/aiPreference.model.js";
import { decryptData } from "../utils/crypto.js";

export async function buildAIContext(userId) {
  const preferences = await AiPreference.findOne({ userId }).lean();

  const knowledgeDocs = await Knowledge.find({ userId })
    .sort({ priority: -1 })
    .limit(20)
    .lean();

  const knowledge = knowledgeDocs.map(k => ({
    category: k.category,
    key: k.key,
    value: decryptData(k.value)
  }));

  return { preferences, knowledge };
}
