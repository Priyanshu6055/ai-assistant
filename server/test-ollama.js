async function testOllama() {
    console.log("Testing Ollama connection with native fetch...");
    try {
        const res = await fetch("http://localhost:11434/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "mistral",
                prompt: "Say 'Ollama is working' in one word.",
                stream: false
            })
        });

        if (!res.ok) {
            console.error("Ollama responded with error:", res.status, res.statusText);
            return;
        }

        const json = await res.json();
        console.log("Ollama Response:", json.response);
    } catch (err) {
        console.error("Failed to connect to Ollama:", err.message);
    }
}

testOllama();
