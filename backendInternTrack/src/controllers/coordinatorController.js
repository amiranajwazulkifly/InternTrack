import {
  getCoordinatorCompanies,
  getCoordinatorStudentById,
  getCoordinatorStudents,
  updateCoordinatorStudent,
} from "../services/coordinatorService.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  coordinatorCompanyQuerySchema,
  coordinatorStudentQuerySchema,
  coordinatorStudentUpdateSchema,
} from "../utils/validation.js";

export const listCoordinatorStudents = asyncHandler(async (req, res) => {
  const filters = coordinatorStudentQuerySchema.parse(req.query);
  const students = await getCoordinatorStudents(filters);
  res.status(200).json({ success: true, count: students.length, data: students });
});

export const showCoordinatorStudent = asyncHandler(async (req, res) => {
  const student = await getCoordinatorStudentById(req.params.id);
  res.status(200).json({ success: true, data: student });
});

export const patchCoordinatorStudent = asyncHandler(async (req, res) => {
  const data = coordinatorStudentUpdateSchema.parse(req.body);
  const student = await updateCoordinatorStudent(req.params.id, data);
  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    data: student,
  });
});

export const listCoordinatorCompanies = asyncHandler(async (req, res) => {
  const filters = coordinatorCompanyQuerySchema.parse(req.query);
  const companies = await getCoordinatorCompanies(filters);
  res.status(200).json({ success: true, count: companies.length, data: companies });
});
