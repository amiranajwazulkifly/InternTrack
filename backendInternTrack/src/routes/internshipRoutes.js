import express from "express";

import {
  createInternshipController,
  getInternshipsController,
  getInternshipByIdController,
  getMyInternshipsController,
  updateInternshipController,
  closeInternshipController,
} from "../controllers/internshipController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";
import { validateId } from "../middleware/validateIdMiddleware.js";

import { getInternshipApplicationsController } from "../controllers/applicationController.js";

const router = express.Router();

router.get("/", getInternshipsController);

router.get(
  "/my",
  authenticate,
  authorize("company"),
  getMyInternshipsController,
);

router.post(
  "/",
  authenticate,
  authorize("company"),
  createInternshipController,
);

router.get(
  "/:id/applications",
  authenticate,
  authorize("company"),
  validateId,
  getInternshipApplicationsController,
);

router.get("/:id", validateId, getInternshipByIdController);

router.put(
  "/:id",
  authenticate,
  authorize("company"),
  validateId,
  updateInternshipController,
);

router.patch(
  "/:id/close",
  authenticate,
  authorize("company"),
  validateId,
  closeInternshipController,
);

export default router;
