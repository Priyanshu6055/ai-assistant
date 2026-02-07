// Map keywords to your MongoDB 'category' fields
export const CATEGORY_MAP = {
  food: [
    "eat",
    "food",
    "hungry",
    "lunch",
    "dinner",
    "breakfast",
    "cuisine",
    "paratha",
    "meal",
    "restaurant",
  ],
  games: [
    "game",
    "play",
    "gaming",
    "entertainment",
    "bored",
    "console",
    "hobby",
    "fun",
  ],
  profile: [
    "who am i",
    "my name",
    "about me",
    "myself",
    "background",
    "experience",
    "identity",
  ],
  fashion: ["wear", "dress", "outfit", "clothes", "style", "fashion", "look"],
};

/**
 * Determines if the query needs personal context (PERSONAL) or general knowledge (GENERAL)
 */
export function determineContextScope(message = "") {
  const m = message.toLowerCase();

  // Triggers that indicate the AI should look at personal knowledge
  const personalTriggers = [
    "me",
    "my",
    "i ",
    "i'm",
    "should i",
    "suggest",
    "recommend",
    "who am",
    "for me",
    "like", // "i like..."
    "prefer",
    "want",
    ...Object.values(CATEGORY_MAP).flat(), // Include all category keywords as triggers
  ];

  return personalTriggers.some((t) => m.includes(t)) ? "PERSONAL" : "GENERAL";
}

/**
 * Extracts specific categories to filter MongoDB results
 */
export function extractCategories(message = "") {
  const m = message.toLowerCase();
  const found = Object.entries(CATEGORY_MAP)
    .filter(([_, keywords]) => keywords.some((word) => m.includes(word)))
    .map(([category]) => category);

  return found.length > 0 ? found : ["profile"];
}
