import api from "./api";

import type {
  StudentProfileResponse,
  UpdateStudentProfileRequest,
} from "../types/student";

export const getStudentProfile = async () => {
  const response = await api.get<StudentProfileResponse>("/students/me");

  return response.data;
};

export const updateStudentProfile = async (
  data: UpdateStudentProfileRequest,
) => {
  const response = await api.put("/students/me", data);

  return response.data;
};
