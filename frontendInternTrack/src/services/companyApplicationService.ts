import api from "./api";

export interface CompanyApplicant {
  id: number;
  status: string;
  cover_letter: string | null;
  applied_at: string;
  reviewed_at: string | null;

  student_id: number;
  student_no: string;
  programme: string;
  faculty: string;
  skills: string | null;

  name: string;
  email: string;
}

export const getInternshipApplications = async (internshipId: number) => {
  const response = await api.get(`/internships/${internshipId}/applications`);

  return response.data;
};

export const updateApplicationStatus = async (
  applicationId: number,
  status: "under_review" | "accepted" | "rejected",
) => {
  const response = await api.patch(`/applications/${applicationId}/status`, {
    status,
  });

  return response.data;
};
