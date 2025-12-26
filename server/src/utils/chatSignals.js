// utils/chatSignals.js
export function extractSignals(message) {
  const text = message.toLowerCase();

  return {
    confusion: /dont understand|confused|again|simpler|what\?/i.test(text),
    depthRequested: /explain|why|how|detail|deep/i.test(text),
    followUpLikely: text.length < 15,
  };
}
