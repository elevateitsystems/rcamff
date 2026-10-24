import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getMockUserFromRole } from "@/lib/auth-demo";
import { isPlanId, type PlanId } from "@/lib/plans";

export const DEMO_ROLE_COOKIE = "writexray_demo_role";
export const DEMO_PROFILE_COOKIE = "writexray_demo_profile";

export type UserRole = "student" | "admin";
export type AccountType = "student" | "educator" | "professional";

export function isAccountType(value: unknown): value is AccountType {
  return value === "student" || value === "educator" || value === "professional";
}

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
  source: "supabase" | "demo";
}

/** Profile fields we keep for demo accounts (and mirror into Supabase user metadata). */
export type ProfileFields = Partial<Omit<SessionUser, "id" | "role" | "source">>;

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export async function readDemoProfile(): Promise<ProfileFields | null> {
  const raw = (await cookies()).get(DEMO_PROFILE_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as ProfileFields;
  } catch {
    return null;
  }
}

export async function writeDemoProfile(profile: ProfileFields) {
  (await cookies()).set(DEMO_PROFILE_COOKIE, encodeURIComponent(JSON.stringify(profile)), {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
}

function slugId(email: string) {
  return `demo-${email.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

/** The signed-in user, from Supabase when configured, otherwise from the demo session cookies. */
export async function getCurrentUser(): Promise<SessionUser | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (user) {
      const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
      const text = (key: string, fallback = "") => (typeof meta[key] === "string" ? (meta[key] as string) : fallback);
      return {
        id: user.id,
        name: text("full_name", user.email?.split("@")[0] ?? "Student"),
        email: user.email ?? "",
        // user_metadata is user-editable, so the admin role must come from app_metadata.
        role: user.app_metadata?.role === "admin" ? "admin" : "student",
        accountType: isAccountType(meta.account_type) ? meta.account_type : meta.account_type === "healthcare_professional" ? "professional" : "student",
        profession: text("profession", text("field_of_study")),
        institution: text("institution"),
        studyYear: text("year_of_study"),
        experience: text("experience"),
        goal: text("goal"),
        onboarded: meta.onboarded === true,
        plan: isPlanId(meta.plan) ? meta.plan : "free",
        planStartedAt: text("plan_started_at") || null,
        source: "supabase",
      };
    }
  }

  const cookieStore = await cookies();
  const role = cookieStore.get(DEMO_ROLE_COOKIE)?.value;
  if (!role) return null;
  const builtIn = getMockUserFromRole(role);
  const profile = (await readDemoProfile()) ?? {};
  const email = profile.email ?? builtIn?.email ?? "student@writexray.edu.au";
  // Built-in demo accounts are already set up; new sign-ups carry their own onboarding state.
  const isBuiltIn = !!builtIn && (!profile.email || profile.email === builtIn.email);

  return {
    id: slugId(email),
    name: profile.name ?? builtIn?.name ?? "Student",
    email,
    role: role === "admin" ? "admin" : "student",
    accountType: isAccountType(profile.accountType) ? profile.accountType : role === "admin" ? "educator" : "student",
    profession: profile.profession ?? builtIn?.profession ?? "",
    institution: profile.institution ?? builtIn?.institution ?? "",
    studyYear: profile.studyYear ?? builtIn?.studyYear ?? "",
    experience: profile.experience ?? "",
    goal: profile.goal ?? "",
    onboarded: profile.onboarded ?? isBuiltIn,
    plan: isPlanId(profile.plan) ? profile.plan : isBuiltIn ? "semester" : "free",
    planStartedAt: profile.planStartedAt ?? (isBuiltIn ? "2026-07-16" : null),
    source: "demo",
  };
}

/** Persists profile/onboarding/plan changes for the current user. */
export async function updateCurrentUser(changes: ProfileFields) {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      const metadata: Record<string, unknown> = {};
      const map: Record<string, string> = { name: "full_name", studyYear: "year_of_study", planStartedAt: "plan_started_at", accountType: "account_type" };
      for (const [key, value] of Object.entries(changes)) {
        if (key === "email") continue;
        metadata[map[key] ?? key] = value;
      }
      const { error } = await supabase.auth.updateUser({ data: metadata });
      if (error) throw new Error(error.message);
      return;
    }
  }
  const current = (await readDemoProfile()) ?? {};
  const user = await getCurrentUser();
  await writeDemoProfile({
    ...current,
    email: current.email ?? user?.email,
    name: current.name ?? user?.name,
    onboarded: current.onboarded ?? user?.onboarded,
    plan: current.plan ?? user?.plan,
    planStartedAt: current.planStartedAt ?? user?.planStartedAt,
    ...changes,
  });
}
