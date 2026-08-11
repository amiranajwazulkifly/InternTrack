import api from "./api";

import type { StudentDashboardResponse } from "../types/dashboard";

export const getStudentDashboard = async () => {
  const response =
    await api.get<StudentDashboardResponse>("/dashboard/student");

  return response.data;
};

import type { CompanyDashboardResponse } from "../types/companyDashboard";

export const getCompanyDashboard = async () => {
  const response =
    await api.get<CompanyDashboardResponse>("/dashboard/company");

  return response.data;
};

import type { CoordinatorDashboardResponse } from "../types/coordinatorDashboard";

export const getCoordinatorDashboard = async () => {
  const response = await api.get<CoordinatorDashboardResponse>(
    "/dashboard/coordinator",
  );

  return response.data;
};

import type { AdminDashboardResponse } from "../types/adminDashboard";

export const getAdminDashboard = async () => {
  const response = await api.get<AdminDashboardResponse>("/dashboard/admin");

  return response.data;
};
