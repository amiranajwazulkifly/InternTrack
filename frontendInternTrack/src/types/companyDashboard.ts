export interface CompanyProfileSummary {
  id: number;
  company_name: string;
  industry: string | null;
  name: string;
  email: string;
}

export interface CompanyInternshipStats {
  total_internships: number | string;
  open_internships: number | string;
  closed_internships: number | string;
}

export interface CompanyApplicationStats {
  total_applications: number | string;
  submitted: number | string;
  under_review: number | string;
  accepted: number | string;
  rejected: number | string;
}

export interface CompanyRecentApplication {
  id: number;
  status: string;
  applied_at: string;
  student_name: string;
  student_no: string;
  programme: string;
  internship_title: string;
}

export interface CompanyDashboardData {
  profile: CompanyProfileSummary;
  internship_stats: CompanyInternshipStats;
  application_stats: CompanyApplicationStats;
  recent_applications: CompanyRecentApplication[];
}

export interface CompanyDashboardResponse {
  success: boolean;
  data: CompanyDashboardData;
}
