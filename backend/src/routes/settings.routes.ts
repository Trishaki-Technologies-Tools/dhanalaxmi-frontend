import { Router } from "express";
import {
  getSilverRate,
  updateSilverRate,
  getStoreSettings,
  updateStoreSettings,
} from "../controllers/settings.controller.js";
import { authenticate, requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/silver-rate", getSilverRate);
router.post("/silver-rate", authenticate, requireAdmin, updateSilverRate);
router.get("/store", getStoreSettings);
router.put("/store", authenticate, requireAdmin, updateStoreSettings);

export default router;
