import {
  createApplication,
  getMyApplications,
  withdrawApplication,
  getInternshipApplications,
  updateApplicationStatus,
} from "../services/applicationService.js";

import {
  applicationSchema,
  applicationStatusSchema,
} from "../utils/validation.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createApplicationController = asyncHandler(async (req, res) => {
  const validatedData = applicationSchema.parse(req.body);

  const application = await createApplication(req.user.id, validatedData);

  res.status(201).json({
    success: true,
    message: "Application submitted successfully",
    data: application,
  });
});

export const getMyApplicationsController = asyncHandler(async (req, res) => {
  const applications = await getMyApplications(req.user.id);

  res.status(200).json({
    success: true,
    count: applications.length,
    data: applications,
  });
});

export const withdrawApplicationController = asyncHandler(
  async (req, res) => {
    const application = await withdrawApplication(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Application withdrawn successfully",
      data: application,
    });
  },
);

export const getInternshipApplicationsController = asyncHandler(
  async (req, res) => {
    const applications = await getInternshipApplications(
      req.user.id,
      req.params.id,
    );

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  },
);

export const updateApplicationStatusController = asyncHandler(
  async (req, res) => {
    const validatedData = applicationStatusSchema.parse(req.body);

    const application = await updateApplicationStatus(
      req.user.id,
      req.params.id,
      validatedData.status,
    );

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      data: application,
    });
  },
);
