export interface CoordinatorDashboardData {
  profile: {
    id: number;
    staff_no: string;
    department: string;
    name: string;
    email: string;
  };

  stats: {
    pending_placements: number | string;

    approved_placements: number | string;

    accepted_applications: number | string;
  };

  recent_placements: {
    id: number;
    status: string;
    approved_at: string;
    start_date: string;
    end_date: string;
    student_name: string;
    internship_title: string;
    company_name: string;
  }[];
}

export interface CoordinatorDashboardResponse {
  success: boolean;
  data: CoordinatorDashboardData;
}
