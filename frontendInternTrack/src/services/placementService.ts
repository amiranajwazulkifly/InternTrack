import api from "./api";

import type { PlacementResponse } from "../types/placement";

export const getMyPlacement = async () => {
  const response = await api.get<PlacementResponse>("/placements/my");

  return response.data;
};

export interface PendingPlacement {
  application_id: number;
  application_status: string;
  applied_at: string;

  student_id: number;
  student_no: string;
  programme: string;
  faculty: string;

  student_name: string;
  student_email: string;

  internship_id: number;
  internship_title: string;

  start_date: string | null;
  end_date: string | null;

  company_id: number;
  company_name: string;
}

export interface CreatePlacementRequest {
  application_id: number;
  start_date: string;
  end_date: string;
}

export const getPendingPlacements = async () => {
  const response = await api.get("/placements/pending");

  return response.data;
};

export const createPlacement = async (data: CreatePlacementRequest) => {
  const response = await api.post("/placements", data);

  return response.data;
};
