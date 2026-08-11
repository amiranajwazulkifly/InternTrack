import express from "express";

import {
  getMyCompanyProfile,
  updateMyCompanyProfile,
} from "../controllers/companyController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/me", authenticate, authorize("company"), getMyCompanyProfile);

router.put("/me", authenticate, authorize("company"), updateMyCompanyProfile);

export default router;
