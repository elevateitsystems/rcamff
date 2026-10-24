import type { PlanId } from "@/lib/plans";

export type UserRole = "student" | "admin";
export type AccountType = "student" | "educator" | "professional";

export function isAccountType(value: unknown): value is AccountType {
  return value === "student" || value === "educator" || value === "professional";
}

/** The signed-in (demo) user, as seen by every page. Contains no credentials. */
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
}

/** Profile fields a user can change (everything except identity and role). */
export type ProfileFields = Partial<Omit<SessionUser, "id" | "role" | "email">>;
