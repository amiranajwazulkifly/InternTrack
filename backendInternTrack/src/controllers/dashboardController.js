import asyncHandler from "../utils/asyncHandler.js";

import {
  getStudentDashboard,
  getCompanyDashboard,
  getCoordinatorDashboard,
  getAdminDashboard,
} from "../services/dashboardService.js";

export const getStudentDashboardController = asyncHandler(async (req, res) => {
  const dashboard = await getStudentDashboard(req.user.id);

  res.status(200).json({
    success: true,
    data: dashboard,
  });
});

export const getCompanyDashboardController = asyncHandler(async (req, res) => {
  const dashboard = await getCompanyDashboard(req.user.id);

  res.status(200).json({
    success: true,
    data: dashboard,
  });
});

export const getCoordinatorDashboardController = asyncHandler(
  async (req, res) => {
    const dashboard = await getCoordinatorDashboard(req.user.id);

    res.status(200).json({
      success: true,
      data: dashboard,
    });
  },
);

export const getAdminDashboardController = asyncHandler(async (req, res) => {
  const dashboard = await getAdminDashboard();

  res.status(200).json({
    success: true,
    data: dashboard,
  });
});
