import { queryLocalLLMChat } from "../ai/ai.client.js";

/**
 * Scans a message for personal facts to save to long-term memory.
 * @param {string} message - The user's input message
 * @returns {Promise<Object|null>} - { category: string, key: string, value: string } or null
 */
export async function extractPersonalFact(message) {
    const prompt = `[INST]
TASK: Analyze if the USER MESSAGE contains a permanent personal fact about the user (preference, trait, relationship, goal).
If yes, extract it into a JSON object: {"category": "...", "key": "...", "value": "..."}
If no, return JSON: {"fact": false}

CATEGORIES: "food", "tech", "personal", "travel", "work", "hobby".
KEY: A short unique identifier (e.g., "coffee_preference").
VALUE: The fact (e.g., "Likes black coffee without sugar").

EXAMPLES:
Msg: "I love spicy tacos" -> {"category": "food", "key": "spicy_food", "value": "Loves spicy tacos"}
Msg: "I am a Python developer" -> {"category": "work", "key": "job_title", "value": "Python Developer"}
Msg: "Open the door" -> {"fact": false}

USER MESSAGE: "${message}"
OUTPUT JSON ONLY:
[/INST]`;

    try {
        const raw = await queryLocalLLMChat({ prompt, temperature: 0.1 });
        const jsonMatch = raw.match(/\{[\s\S]*?\}/);
        if (!jsonMatch) return null;

        const data = JSON.parse(jsonMatch[0]);
        if (data.fact === false) return null;

        // Validate keys
        if (data.category && data.key && data.value) {
            return {
                category: data.category.toLowerCase(),
                key: data.key.toLowerCase().replace(/\s+/g, "_"),
                value: data.value
            };
        }
    } catch (err) {
        console.error("Fact extraction failed:", err);
    }
    return null;
}
