export async function queryLLM({ prompt }) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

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
          temperature: 0.6,
          max_tokens: 500
        }
      })
    });

    const json = await res.json();
    return json.response || "No response generated.";

  } catch (err) {
    return "Sorry, I couldn’t generate a response right now.";
  } finally {
    clearTimeout(timeout);
  }
}
