import Knowledge from "../models/knowledge.model.js";
import AiPreference from "../models/aiPreference.model.js";
import { decryptData } from "../utils/crypto.js";
// context.builder.js

const flattenValue = (val) => {
  // Handle null/undefined
  if (val === null || val === undefined) return "";
  
  // If it's already a string, return it
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return flattenValue(parsed); // Recurse if it was a stringified JSON
    } catch {
      return val;
    }
  }

  // If it's an object, flatten its entries
  if (typeof val === "object") {
    return Object.entries(val)
      .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${typeof v === 'object' ? JSON.stringify(v) : v}`)
      .join(". ");
  }

  return String(val);
};

export async function buildAIContext(userId, scope = "GENERAL") {
  const preferences = await AiPreference.findOne({ userId }).lean();
  
  if (scope === "GENERAL") return { preferences: preferences || {}, knowledge: [] };

  const docs = await Knowledge.find({ userId }).sort({ priority: -1 }).limit(10).lean();

  const knowledge = docs.map(doc => {
    // 1. Decrypt
    const decrypted = decryptData(doc.value);
    
    // 2. Flatten (Critical Fix)
    const parsedValue = flattenValue(decrypted);

    return { 
      category: doc.category, 
      key: doc.key, 
      value: parsedValue 
    };
  });

  // DEBUG LOGS - Verify the actual text here
  console.log(`--- SCOPE: PERSONAL | Found ${knowledge.length} docs ---`);
  knowledge.forEach((k, i) => {
    console.log(`[${i}] ${k.category}.${k.key}: ${k.value}`);
  });

  return { preferences: preferences || {}, knowledge };
}