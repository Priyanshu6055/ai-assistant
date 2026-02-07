import Knowledge from "../models/knowledge.model.js";
import { encryptData } from "../utils/crypto.js";

/**
 * Saves a discovered fact to the Knowledge Base.
 * Updates existing keys if found to keep memory fresh.
 */
export async function saveToKnowledge(userId, { category, key, value }) {
    try {
        const encryptedValue = encryptData(value);

        await Knowledge.findOneAndUpdate(
            { userId, category, key },
            {
                value: encryptedValue,
                priority: 10, // High priority for auto-learned facts
                updatedAt: new Date()
            },
            { upsert: true, new: true }
        );
        console.log(`💾 Saved Knowledge: [${category}] ${key}`);
    } catch (err) {
        console.error("Failed to save knowledge:", err);
    }
}
