// src/models/knowledge.model.js
import mongoose from "mongoose";

const knowledgeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },

    category: { type: String, index: true },
    key: { type: String },

    value: { type: String }, // 🔐 encrypted text or JSON

    priority: { type: Number, default: 5 }, // 1–10
    tags: [String]
  },
  { timestamps: true }
);

knowledgeSchema.index({ userId: 1, category: 1, key: 1 }, { unique: true });

export default mongoose.model("Knowledge", knowledgeSchema);
