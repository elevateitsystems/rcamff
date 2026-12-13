import type { PlanId } from "@/lib/plans";

export type UserRole = "student" | "admin";
export type AccountType = "student" | "educator" | "professional";

export function isAccountType(value: unknown): value is AccountType {
  return value === "student" || value === "educator" || value === "professional";
}

/** The signed-in user (from GET /auth/me), as seen by every page. Contains no credentials. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  accountType: AccountType;
  profession: string;
  institution: string;
  studyYear: string;
  experience: string;
  goal: string;
  onboarded: boolean;
  plan: PlanId;
  planStartedAt: string | null;
  /** Suspended members are blocked from the app (the backend still returns them from /auth/me). */
  status: "active" | "suspended";
}

/** Profile fields a user can change (everything except identity and role). */
export type ProfileFields = Partial<Pick<SessionUser, "name" | "profession" | "institution" | "studyYear" | "experience">>;
