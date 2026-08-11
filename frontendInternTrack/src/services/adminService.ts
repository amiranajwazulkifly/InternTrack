import api from "./api";

import type {
  AdminCompany,
  AdminCoordinator,
  AdminStudent,
  AdminUser,
} from "../types/admin";

interface UsersResponse {
  success: boolean;
  count: number;
  data: AdminUser[];
}

interface StudentsResponse {
  success: boolean;
  count: number;
  data: AdminStudent[];
}

interface CompaniesResponse {
  success: boolean;
  count: number;
  data: AdminCompany[];
}

interface CoordinatorsResponse {
  success: boolean;
  count: number;
  data: AdminCoordinator[];
}

export interface UserFilters {
  search?: string;
  role?: string;
  status?: string;
}

export const getUsers = async (filters: UserFilters = {}) => {
  const response = await api.get<UsersResponse>("/admin/users", {
    params: filters,
  });

  return response.data;
};

export const updateUserStatus = async (
  id: number,
  status: "active" | "inactive",
) => {
  const response = await api.patch(`/admin/users/${id}/status`, {
    status,
  });

  return response.data;
};

export const getStudents = async () => {
  const response = await api.get<StudentsResponse>("/admin/students");

  return response.data;
};

export const getCompanies = async () => {
  const response = await api.get<CompaniesResponse>("/admin/companies");

  return response.data;
};

export const getCoordinators = async () => {
  const response = await api.get<CoordinatorsResponse>("/admin/coordinators");

  return response.data;
};
