import express from "express";
import { auth } from "../../middleware/auth.middleware.js";
import {
  getPreferences,
  updatePreferences
} from "../../controllers/preferences/preferences.controller.js";

const router = express.Router();
router.use(auth);

router.get("/", getPreferences);
router.put("/", updatePreferences);

export default router;
