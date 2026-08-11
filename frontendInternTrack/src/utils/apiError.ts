import axios from "axios";

export function getApiErrorMessage(error: unknown, fallback: string, conflictMessage?: string) {
  if (!axios.isAxiosError(error)) return fallback;
  switch (error.response?.status) {
    case 400: return "Check the information provided and try again.";
    case 403: return "You do not have permission to perform this action.";
    case 404: return "The requested record could not be found.";
    case 409: return conflictMessage || "This action has already been completed or conflicts with the current record.";
    default: return fallback;
  }
}
