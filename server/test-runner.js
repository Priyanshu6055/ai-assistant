import { parseLLMResponse } from "./src/ai/ai.response.parser.js";

const testCases = [
    {
        name: "Format 1: New (Single JSON + actions array)",
        input: `{"response": "Opening Chrome...", "actions": [{"action": "OPEN_APP", "payload": {"app": "chrome"}}]}`
    },
    {
        name: "Format 2: Legacy (Single JSON + action property)",
        input: `{"response": "Searching...", "action": "SEARCH_YOUTUBE", "payload": {"query": "cats"}}`
    },
    {
        name: "Format 3: Multi-Block (Old Bundled)",
        input: `{"response": "Opening...", "action": "OPEN_APP", "payload": {"app": "note"}} {"response": "Searching...", "action": "SEARCH", "payload": {}}`
    }
];

testCases.forEach(tc => {
    console.log(`\n--- TEST: ${tc.name} ---`);
    const result = parseLLMResponse(tc.input);
    console.log(JSON.stringify(result, null, 2));
});
