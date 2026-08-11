import api from "./api";

export interface Internship {
  id: number;
  title: string;
  description: string;
  location: string | null;
  allowance: string | number | null;
  duration_months: number | null;
  positions_available: number;
  requirements: string | null;
  status: string;
  application_deadline: string | null;
  start_date: string | null;
  end_date: string | null;
  company_id: number;
  company_name: string;
  industry: string | null;
}

interface InternshipResponse {
  success: boolean;
  count: number;
  data: Internship[];
}

interface InternshipFilters {
  search?: string;
  location?: string;
  min_allowance?: number;
}

interface SingleInternshipResponse {
  success: boolean;
  data: Internship;
}

export const getInternshipById = async (id: number) => {
  const response = await api.get<SingleInternshipResponse>(
    `/internships/${id}`,
  );

  return response.data;
};

export const getInternships = async (filters: InternshipFilters = {}) => {
  const response = await api.get<InternshipResponse>("/internships", {
    params: filters,
  });

  return response.data;
};

export interface CreateInternshipRequest {
  title: string;
  description: string;
  location?: string;
  allowance?: number;
  duration_months?: number;
  positions_available: number;
  requirements?: string;
  application_deadline?: string;
  start_date?: string;
  end_date?: string;
  status?: "draft" | "open" | "closed" | "filled";
}

export const getMyInternships = async () => {
  const response = await api.get("/internships/my");

  return response.data;
};

export const createInternship = async (data: CreateInternshipRequest) => {
  const response = await api.post("/internships", data);

  return response.data;
};

export const updateInternship = async (
  id: number,
  data: CreateInternshipRequest,
) => {
  const response = await api.put(`/internships/${id}`, data);

  return response.data;
};

export const closeInternship = async (id: number) => {
  const response = await api.patch(`/internships/${id}/close`);

  return response.data;
};
