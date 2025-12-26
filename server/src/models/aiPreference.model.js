// src/models/aiPreference.model.js
import mongoose from "mongoose";

const aiPreferenceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },

    tone: { type: String, default: "professional" },
    verbosity: { type: String, default: "short" },
    emoji: { type: Boolean, default: false },
    voiceEnabled: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("AiPreference", aiPreferenceSchema);
