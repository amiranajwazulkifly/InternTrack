export type UserRole = "student" | "company" | "coordinator" | "admin";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;

  data: {
    user: User;
    token: string;
  };
}

export interface StudentRegistrationRequest {
  name: string;
  email: string;
  password: string;
  student_no: string;
  programme: string;
  faculty: string;
}

export interface CompanyRegistrationRequest {
  name: string;
  email: string;
  password: string;
  company_name: string;
  industry?: string;
}

export interface RegistrationResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token?: string;
  };
}
