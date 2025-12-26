export async function queryLocalLLMChat({ prompt }) {
  const controller = new AbortController();
  // 30s is the sweet spot for CPU-based production locals
  const timeout = setTimeout(() => controller.abort(), 80000); 

  try {
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "mistral",
        prompt,
        stream: false,
        options: {
          temperature: 0.1,
          num_predict: 100, // Short response = faster return
          num_thread: 8,    // Match this to your CPU physical cores
          num_ctx: 2048     // Keep context window small for speed
        },
        keep_alive: "5m"    // Keeps model in RAM for 5 mins after last use
      })
    });

    const json = await res.json();
    return json.response;
  } catch (err) {
    if (err.name === 'AbortError') {
      console.error("LLM Timeout: Generation took longer than 30s.");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}