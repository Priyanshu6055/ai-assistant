import { queryLocalLLMChat } from "./src/ai/ai.client.js";
import { buildPrompt } from "./src/ai/prompt.builder.js";

const TEST_MSG = "open notepad an write an mail in notepad for leave to HR";

console.log(`\n--- TESTING GENERATION: "${TEST_MSG}" ---\n`);

async function run() {
    const prompt = buildPrompt({
        message: TEST_MSG,
        mode: "AUTOMATION",
        preferences: { tone: "professional", verbosity: "high", emoji: "none" },
        knowledge: [],
        scope: "GENERAL"
    });

    try {
        const raw = await queryLocalLLMChat({ prompt });
        console.log("Raw LLM Output:\n", raw);
    } catch (e) {
        console.error("Error:", e);
    }
}

run();
