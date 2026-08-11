import api from "./api";

export interface StudentApplication {
  id: number;
  internship_position_id: number;
  status: string;
  cover_letter: string | null;
  applied_at: string;
  reviewed_at?: string | null;

  title: string;
  company_name: string;
  location: string | null;
  allowance?: string | number | null;
}

interface MyApplicationsResponse {
  success: boolean;
  count: number;
  data: StudentApplication[];
}

export interface ApplicationPayload {
  internship_position_id: number;
  cover_letter?: string;
}

interface ApplyApplicationResponse {
  success: boolean;
  message: string;
  data: StudentApplication;
}

export const getMyApplications = async () => {
  const response = await api.get<MyApplicationsResponse>("/applications/my");

  return response.data;
};

export const withdrawApplication = async (id: number) => {
  const response = await api.patch(`/applications/${id}/withdraw`);

  return response.data;
};

export const applyForInternship = async (data: ApplicationPayload) => {
  const response = await api.post<ApplyApplicationResponse>(
    "/applications",
    data,
  );

  return response.data;
};
