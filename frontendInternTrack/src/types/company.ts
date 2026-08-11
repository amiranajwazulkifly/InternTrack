export interface CompanyProfile {
  id: number;
  company_name: string;
  industry: string | null;
  description: string | null;
  address: string | null;
  website: string | null;
  phone: string | null;

  company_status: string;

  user_id: number;
  name: string;
  email: string;
  account_status: string;
}

export interface CompanyProfileResponse {
  success: boolean;
  data: CompanyProfile;
}

export interface UpdateCompanyProfileRequest {
  name: string;
  company_name: string;
  industry?: string;
  description?: string;
  address?: string;
  website?: string;
  phone?: string;
}
