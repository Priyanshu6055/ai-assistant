import { executeSystemAction } from "./src/services/system.service.js";

async function testActions() {
    console.log("--- Testing System Actions ---");

    try {
        console.log("Testing OPEN_URL (YouTube)...");
        await executeSystemAction({ action: "OPEN_URL", payload: { url: "https://www.youtube.com" } });

        console.log("Testing SEARCH_YOUTUBE...");
        await executeSystemAction({ action: "SEARCH_YOUTUBE", payload: { query: "lofi hip hop" } });

        console.log("Testing OPEN_APP (Notepad)...");
        await executeSystemAction({ action: "OPEN_APP", payload: { app: "notepad" } });

        console.log("✅ All tests triggered successfully.");
    } catch (err) {
        console.error("❌ Action failed:", err);
    }
}

testActions();
