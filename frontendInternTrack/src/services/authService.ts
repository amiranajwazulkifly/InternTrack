import api from "./api";

import type {
  CompanyRegistrationRequest,
  LoginRequest,
  LoginResponse,
  RegistrationResponse,
  StudentRegistrationRequest,
  User,
} from "../types/auth";

export const login = async (credentials: LoginRequest) => {
  const response = await api.post<LoginResponse>("/auth/login", credentials);

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get<{
    success: boolean;
    data: {
      user: User;
    };
  }>("/auth/me");

  return response.data;
};

export const registerStudent = async (data: StudentRegistrationRequest) => {
  const response = await api.post<RegistrationResponse>(
    "/auth/register/student",
    data,
  );

  return response.data;
};

export const registerCompany = async (data: CompanyRegistrationRequest) => {
  const response = await api.post<RegistrationResponse>(
    "/auth/register/company",
    data,
  );

  return response.data;
};
