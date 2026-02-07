export async function queryLocalLLMChat({ prompt }) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);
  const model = process.env.OLLAMA_MODEL || "mistral";
  console.log(`[LLM] Querying model: ${model} via http://127.0.0.1:11434`);

  try {
    const res = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
        options: {
          temperature: 0.1,
          num_ctx: 4096
        },
        keep_alive: "5m"
      })
    });

    const json = await res.json();
    return json.response;
  } catch (err) {
    if (err.name === 'AbortError') {
      console.error("LLM Timeout: Generation took longer than 120s.");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export async function queryLocalLLMStream({ prompt, onChunk }) {
  const controller = new AbortController();
  const model = process.env.OLLAMA_MODEL || "mistral";

  try {
    const res = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        prompt,
        stream: true,
        options: {
          temperature: 0.1,
          num_ctx: 4096
        }
      })
    });

    if (!res.ok) throw new Error(`Ollama error: ${res.statusText}`);

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const json = JSON.parse(line);
          if (json.response) {
            onChunk(json.response);
          }
          if (json.done) return;
        } catch (e) {
          console.error("Error parsing streaming chunk", e);
        }
      }
    }
  } catch (err) {
    console.error("Streaming Error:", err);
    throw err;
  }
}
