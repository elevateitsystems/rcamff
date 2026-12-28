// Error codes the backend returns in `{ error: { code, message, fields } }`.
export type ApiErrorCode =
  | "VALIDATION_ERROR" | "UNAUTHENTICATED" | "TOKEN_EXPIRED" | "INVALID_REFRESH_TOKEN" | "FORBIDDEN" | "ACCOUNT_SUSPENDED"
  | "NOT_FOUND" | "CONFLICT" | "RATE_LIMITED" | "PAYLOAD_TOO_LARGE" | "INTERNAL_ERROR" | "EMAIL_TAKEN" | "INVALID_CREDENTIALS"
  | "INVALID_TOKEN" | "CASE_LOCKED" | "COACH_LIMIT_REACHED" | "NO_EXAMINER_ATTEMPTS" | "EXAM_NOT_AVAILABLE" | "COACH_NOT_AVAILABLE"
  | "ATTEMPT_EXPIRED" | "ATTEMPT_NOT_ACTIVE" | "ALREADY_SUBMITTED" | "PAYMENT_REQUIRED" | "PAYMENTS_UNAVAILABLE" | "PLAN_ACTIVE"
  | "NOT_REFUNDABLE" | "STORAGE_UNAVAILABLE" | "DUPLICATE_INVITE" | "MARKING_UNAVAILABLE"
  | "NETWORK_ERROR" | "UNKNOWN";

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly fields?: Record<string, string>;

  constructor(status: number, code: ApiErrorCode, message: string, fields?: Record<string, string>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

const fallbackMessages: Partial<Record<ApiErrorCode, string>> = {
  NETWORK_ERROR: "We couldn't reach WriteXrayReports. Check your connection and try again.",
  RATE_LIMITED: "Too many requests. Please wait a moment and try again.",
  INTERNAL_ERROR: "Something went wrong on our side. Please try again.",
  UNAUTHENTICATED: "Please log in to continue.",
  PAYMENTS_UNAVAILABLE: "Payments are temporarily unavailable. Please try again later.",
  MARKING_UNAVAILABLE: "We couldn't mark your report just now. Your work is saved. Please try again in a minute.",
  STORAGE_UNAVAILABLE: "File uploads are temporarily unavailable. Please try again later.",
};

/** A user-facing message for any thrown value (the backend's own message when it sent one). */
export function errorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (error instanceof ApiError) {
    const fields = error.fields ? [...new Set(Object.values(error.fields).filter(Boolean))] : [];
    if (error.code === "VALIDATION_ERROR" && fields.length) return fields.slice(0, 3).join(" ");
    return error.message || fallbackMessages[error.code] || fallback;
  }
  return error instanceof Error && error.message ? error.message : fallback;
}

export const isApiError = (error: unknown, ...codes: ApiErrorCode[]): error is ApiError =>
  error instanceof ApiError && (codes.length === 0 || codes.includes(error.code));
