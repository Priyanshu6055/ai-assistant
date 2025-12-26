// src/controllers/preferences/preferences.controller.js
import AiPreference from "../../models/aiPreference.model.js";

export const getPreferences = async (req, res) => {
  const prefs = await AiPreference.findOne({ userId: req.user.id });
  res.json({ success: true, data: prefs });
};

export const updatePreferences = async (req, res) => {
  const prefs = await AiPreference.findOneAndUpdate(
    { userId: req.user.id },
    req.body,
    { upsert: true, new: true }
  );

  res.json({ success: true, data: prefs });
};
