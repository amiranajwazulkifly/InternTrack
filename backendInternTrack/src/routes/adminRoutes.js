import express from "express";

import {
  getAllUsersController,
  getUserByIdController,
  updateUserStatusController,
  getAllStudentsController,
  getAllCompaniesController,
  getAllCoordinatorsController,
  getAdminStatsController,
} from "../controllers/adminController.js";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";
import { validateId } from "../middleware/validateIdMiddleware.js";

const router = express.Router();

router.use(authenticate, authorize("admin"));

router.get("/stats", getAdminStatsController);

router.get("/students", getAllStudentsController);

router.get("/companies", getAllCompaniesController);

router.get("/coordinators", getAllCoordinatorsController);

router.get("/users", getAllUsersController);

router.get("/users/:id", validateId, getUserByIdController);

router.patch("/users/:id/status", validateId, updateUserStatusController);

export default router;
