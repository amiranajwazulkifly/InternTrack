import api from "./api";

import type {
  CompanyProfileResponse,
  UpdateCompanyProfileRequest,
} from "../types/company";

export const getCompanyProfile = async () => {
  const response = await api.get<CompanyProfileResponse>("/companies/me");

  return response.data;
};

export const updateCompanyProfile = async (
  data: UpdateCompanyProfileRequest,
) => {
  const response = await api.put("/companies/me", data);

  return response.data;
};
