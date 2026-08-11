export interface CoordinatorStudent {
  student_id: number;
  student_no: string;
  programme: string;
  faculty: string;
  phone: string | null;
  skills: string | null;
  resume_url: string | null;
  user_id: number;
  name: string;
  email: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string | null;
}

export interface CoordinatorStudentUpdate {
  name: string;
  student_no: string;
  programme: string;
  faculty: string;
  phone?: string;
  skills?: string;
  resume_url?: string;
}

export interface CoordinatorCompany {
  company_id: number;
  company_name: string;
  industry: string | null;
  description: string | null;
  address: string | null;
  website: string | null;
  phone: string | null;
  company_status: "pending" | "approved" | "rejected";
  user_id: number;
  contact_name: string;
  email: string;
  account_status: "active" | "inactive";
  created_at: string;
}
