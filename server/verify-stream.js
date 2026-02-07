import fetch from 'node-fetch';

async function testStreaming() {
    const message = "Explain quantum physics in 3 sentences.";
    console.log(`Sending message: "${message}"`);

    try {
        const response = await fetch("http://localhost:5000/api/ai/ask-stream", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // AUTH TOKEN NEEDED FOR LIVE TEST
                "Authorization": "Bearer TEST_TOKEN"
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            console.error("Server error:", response.statusText);
            return;
        }

        const reader = response.body;
        reader.on('data', (chunk) => {
            const text = chunk.toString();
            console.log("Chunk received:", text);
        });

        reader.on('end', () => {
            console.log("Stream ended.");
        });

    } catch (err) {
        console.error("Connection failed. Is the server running?", err.message);
    }
}

console.log("--- SSE Verification Script ---");
console.log("Note: This script requires the backend server and Ollama to be running.");
testStreaming();
