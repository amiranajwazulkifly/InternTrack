import api from "./api";
import type {
  CoordinatorCompany,
  CoordinatorStudent,
  CoordinatorStudentUpdate,
} from "../types/coordinator";

interface ListResponse<T> {
  success: boolean;
  count: number;
  data: T[];
}

interface ItemResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface StudentFilters {
  search?: string;
  status?: "active" | "inactive" | "";
}

export interface CompanyFilters {
  search?: string;
  status?: "pending" | "approved" | "rejected" | "";
}

export const getCoordinatorStudents = async (filters: StudentFilters = {}) => {
  const response = await api.get<ListResponse<CoordinatorStudent>>("/coordinator/students", { params: filters });
  return response.data;
};

export const getCoordinatorStudent = async (studentId: number) => {
  const response = await api.get<ItemResponse<CoordinatorStudent>>(`/coordinator/students/${studentId}`);
  return response.data;
};

export const updateCoordinatorStudent = async (studentId: number, data: CoordinatorStudentUpdate) => {
  const response = await api.patch<ItemResponse<CoordinatorStudent>>(`/coordinator/students/${studentId}`, data);
  return response.data;
};

export const getCoordinatorCompanies = async (filters: CompanyFilters = {}) => {
  const response = await api.get<ListResponse<CoordinatorCompany>>("/coordinator/companies", { params: filters });
  return response.data;
};
