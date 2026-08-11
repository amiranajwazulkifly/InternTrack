import express from "express";

import {
  getStudentDashboardController,
  getCompanyDashboardController,
  getCoordinatorDashboardController,
  getAdminDashboardController,
} from "../controllers/dashboardController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/student",
  authenticate,
  authorize("student"),
  getStudentDashboardController,
);

router.get(
  "/company",
  authenticate,
  authorize("company"),
  getCompanyDashboardController,
);

router.get(
  "/coordinator",
  authenticate,
  authorize("coordinator"),
  getCoordinatorDashboardController,
);

router.get(
  "/admin",
  authenticate,
  authorize("admin"),
  getAdminDashboardController,
);

export default router;
