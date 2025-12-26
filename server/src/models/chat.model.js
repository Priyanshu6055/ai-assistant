// src/models/chat.model.js
import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },

    inputType: { type: String, enum: ["text", "voice"], default: "text" },
    userMessage: { type: String, required: true },
    aiResponse: { type: String, required: true },

    // Context & memory
    usedKnowledgeKeys: [String],
    scope: { type: String, enum: ["GENERAL", "PERSONAL"], default: "GENERAL" },

    // 🔑 Interaction signals (algorithm fuel)
    signals: {
      confusion: { type: Boolean, default: false },
      depthRequested: { type: Boolean, default: false },
      followUpLikely: { type: Boolean, default: false },
      satisfaction: { type: Boolean }, // inferred later
    },

    // Optional scoring
    qualityScore: { type: Number, min: -1, max: 1, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Chat", chatSchema);
