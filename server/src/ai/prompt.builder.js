// prompt.builder.js
export function buildPrompt({
  message,
  preferences,
  knowledge = [],
  scope,
  recentChat = "",
}) {
  const { tone, verbosity, emoji } = preferences;
  const style = `Tone:${tone}, Detail:${verbosity}, Emojis:${emoji}`;

  // ✅ Optional chat history (only injected when provided)
  const historyBlock = recentChat
    ? `PREVIOUS CONVERSATION (use only if relevant):
${recentChat}

`
    : "";

  if (scope === "PERSONAL" && knowledge.length > 0) {
    const facts = knowledge.map((k) => `- ${k.value}`).join("\n");

    return `[INST]
Respond in JSON: {"response": "..."}.
${style}

${historyBlock}USER CONTEXT (Use only if relevant to the question):
${facts}

TASK:
- Use USER CONTEXT only for personal questions
- Ignore USER CONTEXT for technical or general explanations
- Do not force unrelated facts

QUESTION: "${message}"
[/INST]`;
  }

  return `[INST]
Respond in JSON: {"response": "..."}.
${style}

${historyBlock}QUESTION: "${message}"
[/INST]`;
}
