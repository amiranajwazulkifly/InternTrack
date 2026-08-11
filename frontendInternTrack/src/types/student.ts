export interface StudentProfile {
  id: number;

  student_no: string;

  programme: string;

  faculty: string;

  phone: string | null;

  skills: string | null;

  resume_url: string | null;

  user_id: number;

  name: string;

  email: string;

  status: string;
}

export interface StudentProfileResponse {
  success: boolean;
  data: StudentProfile;
}

export interface UpdateStudentProfileRequest {
  name: string;

  programme: string;

  faculty: string;

  phone?: string;

  skills?: string;

  resume_url?: string;
}
