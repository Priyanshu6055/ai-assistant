import { parseLLMResponse } from "./src/ai/ai.response.parser.js";

const testCases = [
    {
        name: "Single JSON with Actions Array (New Format)",
        input: `{"response": "Sure, opening Chrome and searching YouTube.", "actions": [{"action": "OPEN_APP", "payload": {"app": "chrome"}}, {"action": "SEARCH_YOUTUBE", "payload": {"query": "music"}}]}`
    },
    {
        name: "Legacy Single Action (Fallback)",
        input: `{"response": "Searching...", "action": "SEARCH_YOUTUBE", "payload": {"query": "cats"}}`
    },
    {
        name: "No JSON (Plain Text)",
        input: "I am just talking normally."
    }
];

console.log("--- TESTING NEW PARSER ---\n");

testCases.forEach(tc => {
    console.log(`[TEST] ${tc.name}`);
    const result = parseLLMResponse(tc.input);
    console.log("Result:", JSON.stringify(result, null, 2));
    console.log("------------------------------------------------");
});
