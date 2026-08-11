export interface StudentDashboardStats {
  total_applications: number | string;
  submitted: number | string;
  under_review: number | string;
  accepted: number | string;
  rejected: number | string;
}

export interface RecentApplication {
  id: number;
  status: string;
  applied_at: string;
  internship_title: string;
  company_name: string;
}

export interface StudentPlacement {
  id: number;
  status: string;
  start_date: string;
  end_date: string;
  internship_title: string;
  company_name: string;
}

export interface StudentDashboardData {
  profile: {
    id: number;
    student_no: string;
    programme: string;
    faculty: string;
    name: string;
    email: string;
  };

  stats: StudentDashboardStats;

  recent_applications: RecentApplication[];

  placement: StudentPlacement | null;
}

export interface StudentDashboardResponse {
  success: boolean;
  data: StudentDashboardData;
}
