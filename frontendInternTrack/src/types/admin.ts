export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  created_at: string;
  updated_at: string | null;
}

export interface AdminStudent {
  student_id: number;
  student_no: string;
  programme: string;
  faculty: string;
  phone: string | null;
  skills: string | null;

  user_id: number;
  name: string;
  email: string;
  status: string;
  created_at: string;
}

export interface AdminCompany {
  company_id: number;
  company_name: string;
  industry: string | null;
  description: string | null;
  address: string | null;
  website: string | null;
  phone: string | null;

  user_id: number;
  name: string;
  email: string;
  status: string;
  created_at: string;
}

export interface AdminCoordinator {
  coordinator_id: number;
  staff_no: string;
  department: string;

  user_id: number;
  name: string;
  email: string;
  status: string;
  created_at: string;
}
