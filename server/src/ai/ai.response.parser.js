export function parseLLMResponse(raw) {
  const result = {
    response: "",
    actions: []
  };

  try {
    // 1. Try to parse the whole string as one JSON object first (Preferred)
    // We look for the first { and last } to handle potential noise
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");

    if (start !== -1 && end !== -1 && end > start) {
      const jsonStr = raw.substring(start, end + 1);
      const parsed = JSON.parse(jsonStr);

      // Handle "response"
      if (parsed.response) result.response = parsed.response;

      // Handle "actions" array
      if (Array.isArray(parsed.actions)) {
        result.actions = parsed.actions;
      }
      // Handle single "action" (legacy/fallback)
      else if (parsed.action) {
        result.actions.push({ action: parsed.action, payload: parsed.payload || {} });
      }

      return result;
    }

    // 2. Fallback: Try regex for multiple blocks if single parse failed
    // (This keeps compatibility if LLM stubbornly outputs multiple blocks)
    const matches = raw.match(/\{[\s\S]*?\}/g);
    if (matches) {
      for (const m of matches) {
        try {
          const p = JSON.parse(m);
          if (p.response) result.response += (result.response ? " " : "") + p.response;
          if (p.actions) result.actions.push(...p.actions);
          if (p.action) result.actions.push({ action: p.action, payload: p.payload });
        } catch (e) { }
      }
    }

    // 3. Last resort for response text
    if (!result.response) {
      result.response = raw.replace(/\{[\s\S]*?\}/g, "").trim();
    }

    return result;

  } catch (err) {
    return { response: raw, actions: [] };
  }
}
