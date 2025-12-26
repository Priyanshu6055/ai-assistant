// src/controllers/knowledge/knowledge.controller.js
import Knowledge from "../../models/knowledge.model.js";
import { encryptData } from "../../utils/crypto.js";

export const createKnowledge = async (req, res) => {
  const { category, key, value, priority, tags } = req.body;

  const encryptedValue = encryptData(value);

  const doc = await Knowledge.create({
    userId: req.user.id,
    category,
    key,
    value: encryptedValue,
    priority,
    tags
  });

  res.json({ success: true, data: doc });
};


export const getKnowledge = async (req, res) => {
  const data = await Knowledge.find({ userId: req.user.id });
  res.json({ success: true, data });
};

export const updateKnowledge = async (req, res) => {
  const encryptedValue = encryptData(req.body.value);

  const doc = await Knowledge.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { ...req.body, value: encryptedValue },
    { new: true }
  );

  res.json({ success: true, data: doc });
};

export const deleteKnowledge = async (req, res) => {
  await Knowledge.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id
  });

  res.json({ success: true });
};
