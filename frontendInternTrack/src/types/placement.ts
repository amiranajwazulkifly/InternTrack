export interface StudentPlacement {
  id: number;
  status: string;

  approved_at: string | null;

  start_date: string;
  end_date: string;

  application_id: number;

  internship_id: number;
  internship_title: string;

  location: string | null;

  allowance: string | number | null;

  company_id: number;
  company_name: string;
  industry: string | null;
  address: string | null;

  coordinator_name: string;
}

export interface PlacementResponse {
  success: boolean;
  data: StudentPlacement;
}
