import express from "express";

import {
  getMyStudentProfile,
  updateMyStudentProfile,
} from "../controllers/studentController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/me", authenticate, authorize("student"), getMyStudentProfile);

router.put("/me", authenticate, authorize("student"), updateMyStudentProfile);

export default router;
