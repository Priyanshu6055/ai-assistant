import Knowledge from "../models/knowledge.model.js";

export function inferSatisfaction(message) {
  return /ok|got it|thanks|clear|nice/i.test(message.toLowerCase());
}

export async function updateKnowledgeScore(keys = [], satisfied) {
  if (!keys.length) return;

  const delta = satisfied ? 1 : -1;

  await Knowledge.updateMany(
    { key: { $in: keys } },
    { $inc: { priority: delta } }
  );
}
