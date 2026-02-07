import express from "express";
import { auth } from "../../middleware/auth.middleware.js";
import {
  createKnowledge,
  getKnowledge,
  updateKnowledge,
  deleteKnowledge
} from "../../controllers/knowledge/knowledge.controller.js";

const router = express.Router();

router.use(auth);

router.post("/", createKnowledge);
router.get("/", getKnowledge);
router.put("/:id", updateKnowledge);
router.delete("/:id", deleteKnowledge);

export default router;
