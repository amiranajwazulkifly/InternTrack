import express from "express";

import {
  getPendingPlacementsController,
  createPlacementController,
  getMyPlacementController,
} from "../controllers/placementController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/pending",
  authenticate,
  authorize("coordinator"),
  getPendingPlacementsController,
);

router.post(
  "/",
  authenticate,
  authorize("coordinator"),
  createPlacementController,
);

router.get("/my", authenticate, authorize("student"), getMyPlacementController);

export default router;
