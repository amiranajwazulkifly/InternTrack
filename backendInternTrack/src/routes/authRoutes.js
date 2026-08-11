import express from "express";

import {
  registerStudentController,
  registerCompanyController,
  registerCoordinatorController,
  loginController,
  getMeController,
} from "../controllers/authController.js";

import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register/student", registerStudentController);

router.post("/register/company", registerCompanyController);

router.post("/login", loginController);

router.get("/me", authenticate, getMeController);

router.post(
  "/register/coordinator",
  authenticate,
  authorize("admin"),
  registerCoordinatorController,
);

export default router;
