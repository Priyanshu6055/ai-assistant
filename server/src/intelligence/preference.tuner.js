import AiPreference from "../models/aiPreference.model.js";

export async function autoTunePreferences(userId, signals) {
  let pref = await AiPreference.findOne({ userId });

  // ✅ CREATE IF NOT EXISTS
  if (!pref) {
    pref = await AiPreference.create({ userId });
  }

  // Learning rules
  if (signals.depthRequested) pref.verbosity = "long";
  if (signals.followUpLikely && !signals.depthRequested)
    pref.verbosity = "short";

  if (signals.confusion) pref.tone = "simple";

  await pref.save();
}
