export function buildChatPrompt({ message, knowledge = [] }) {
  const context = knowledge.length
    ? knowledge
        .map(k => `- ${k.category}.${k.key}: ${k.value}`)
        .join("\n")
    : "No personal context available.";

  return `
You are a helpful AI assistant.

Use the user's personal context when it is relevant.
If the question is general, answer normally.
If the context applies, personalize the answer.

USER CONTEXT:
${context}

USER QUESTION:
${message}

ANSWER CLEARLY AND PROFESSIONALLY:
`;
}
