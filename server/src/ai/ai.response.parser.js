export function parseLLMResponse(raw) {
  try {
    const jsonString = raw.substring(
      raw.indexOf("{"),
      raw.lastIndexOf("}") + 1
    );
    return JSON.parse(jsonString).response;
  } catch {
    return raw
      .replace(/["{}]/g, "")
      .replace("response:", "")
      .trim();
  }
}
