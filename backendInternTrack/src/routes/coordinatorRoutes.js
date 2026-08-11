import express from "express";

import {
  listCoordinatorCompanies,
  listCoordinatorStudents,
  patchCoordinatorStudent,
  showCoordinatorStudent,
} from "../controllers/coordinatorController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { validateId } from "../middleware/validateIdMiddleware.js";

const router = express.Router();

router.use(authenticate, authorize("coordinator"));
router.get("/students", listCoordinatorStudents);
router.get("/students/:id", validateId, showCoordinatorStudent);
router.patch("/students/:id", validateId, patchCoordinatorStudent);
router.get("/companies", listCoordinatorCompanies);

export default router;
