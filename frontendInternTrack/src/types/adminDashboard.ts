export interface AdminDashboardData {
  stats: {
    total_students: number | string;
    total_companies: number | string;
    total_coordinators: number | string;
    total_internships: number | string;
    open_internships: number | string;
    total_applications: number | string;
    total_placements: number | string;
    active_users: number | string;
    inactive_users: number | string;
  };

  recent_users: {
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
    created_at: string;
  }[];

  recent_applications: {
    id: number;
    status: string;
    applied_at: string;
    student_name: string;
    internship_title: string;
    company_name: string;
  }[];
}

export interface AdminDashboardResponse {
  success: boolean;
  data: AdminDashboardData;
}
