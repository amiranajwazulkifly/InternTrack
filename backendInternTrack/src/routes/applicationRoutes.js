import express from "express";

import {
  createApplicationController,
  getMyApplicationsController,
  withdrawApplicationController,
  updateApplicationStatusController,
} from "../controllers/applicationController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";
import { validateId } from "../middleware/validateIdMiddleware.js";

const router = express.Router();

router.get(
  "/my",
  authenticate,
  authorize("student"),
  getMyApplicationsController,
);

router.post(
  "/",
  authenticate,
  authorize("student"),
  createApplicationController,
);

router.patch(
  "/:id/withdraw",
  authenticate,
  authorize("student"),
  validateId,
  withdrawApplicationController,
);

router.patch(
  "/:id/status",
  authenticate,
  authorize("company"),
  validateId,
  updateApplicationStatusController,
);

export default router;
