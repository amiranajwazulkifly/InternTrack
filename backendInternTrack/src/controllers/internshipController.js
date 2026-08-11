import {
  createInternship,
  getInternships,
  getInternshipById,
  getMyInternships,
  updateInternship,
  closeInternship,
} from "../services/internshipService.js";

import { internshipSchema } from "../utils/validation.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createInternshipController = asyncHandler(async (req, res) => {
  const validatedData = internshipSchema.parse(req.body);

  const internship = await createInternship(req.user.id, validatedData);

  res.status(201).json({
    success: true,
    message: "Internship created successfully",
    data: internship,
  });
});

export const getInternshipsController = asyncHandler(async (req, res) => {
  const internships = await getInternships(req.query);

  res.status(200).json({
    success: true,
    count: internships.length,
    data: internships,
  });
});

export const getInternshipByIdController = asyncHandler(async (req, res) => {
  const internship = await getInternshipById(req.params.id);

  res.status(200).json({
    success: true,
    data: internship,
  });
});

export const getMyInternshipsController = asyncHandler(async (req, res) => {
  const internships = await getMyInternships(req.user.id);

  res.status(200).json({
    success: true,
    count: internships.length,
    data: internships,
  });
});

export const updateInternshipController = asyncHandler(async (req, res) => {
  const validatedData = internshipSchema.parse(req.body);

  const internship = await updateInternship(
    req.user.id,
    req.params.id,
    validatedData,
  );

  res.status(200).json({
    success: true,
    message: "Internship updated successfully",
    data: internship,
  });
});

export const closeInternshipController = asyncHandler(async (req, res) => {
  const internship = await closeInternship(req.user.id, req.params.id);

  res.status(200).json({
    success: true,
    message: "Internship closed successfully",
    data: internship,
  });
});
