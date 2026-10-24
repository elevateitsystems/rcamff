"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DEMO_ACCOUNTS } from "@/lib/auth-demo";
import { isPlanId } from "@/lib/plans";
import {
  DEMO_PROFILE_COOKIE,
  DEMO_ROLE_COOKIE,
  getCurrentUser,
  isSupabaseConfigured,
  readDemoProfile,
  updateCurrentUser,
  writeDemoProfile,
} from "@/lib/session";

export interface AuthActionState {
  error?: string;
  message?: string;
}

const REGISTERABLE_INSTITUTIONS = new Set([
  "Auckland University of Technology", "Curtin University", "Monash University",
  "Queensland University of Technology", "RMIT University", "University College Dublin",
  "University of Birmingham", "University of Leeds", "University of South Australia",
  "University of Sydney", "University of Toronto", "Institution not listed",
]);

function safePath(value: FormDataEntryValue | null, fallback: string) {
  const path = String(value ?? "");
  return path.startsWith("/") && !path.startsWith("//") ? path : fallback;
}

async function siteOrigin() {
  const headerStore = await headers();
  const origin = headerStore.get("origin");
  if (origin) return origin;
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "localhost:3000";
  const protocol = headerStore.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${protocol}://${host}`;
}

function nameFromEmail(email: string) {
  return email.split("@")[0].split(/[._-]+/).filter(Boolean).map((part) => part[0].toUpperCase() + part.slice(1)).join(" ") || "Student";
}

async function startDemoSession(role: "student" | "admin" | "chiro" | "podiatry") {
  (await cookies()).set(DEMO_ROLE_COOKIE, role, { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 30 });
}

export async function login(_prevState: AuthActionState | undefined, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const redirectTo = safePath(formData.get("redirectTo"), "/dashboard");

  if (!email || !password) return { error: "Please enter your email and password." };

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    revalidatePath("/", "layout");
    redirect(redirectTo);
  }

  // Demo mode: any email signs in. Built-in demo accounts keep their roles; a returning
  // demo sign-up (same browser) keeps its saved profile, onboarding state and plan.
  const demoAccount = DEMO_ACCOUNTS.find((account) => account.email === email);
  const role = demoAccount ? (demoAccount.role as "student" | "admin" | "chiro" | "podiatry") : "student";
  const saved = await readDemoProfile();
  if (demoAccount) {
    (await cookies()).delete(DEMO_PROFILE_COOKIE);
  } else if (saved?.email !== email) {
    await writeDemoProfile({ email, name: nameFromEmail(email), onboarded: true, plan: "free" });
  }
  await startDemoSession(role);
  revalidatePath("/", "layout");
  redirect(role === "admin" ? "/admin" : redirectTo);
}

export async function signup(_prevState: AuthActionState | undefined, formData: FormData): Promise<AuthActionState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const accountType = String(formData.get("accountType") ?? "");
  const fieldOfStudy = String(formData.get("fieldOfStudy") ?? "").trim();
  const institution = String(formData.get("institution") ?? "").trim();
  const yearOfStudy = String(formData.get("yearOfStudy") ?? "").trim();
  const educatorRole = String(formData.get("educatorRole") ?? "").trim();
  const profession = String(formData.get("profession") ?? "").trim();
  const educationalDisclaimerAccepted = formData.get("educationalDisclaimerAccepted") === "on";
  const termsAccepted = formData.get("termsAccepted") === "on";

  if (!fullName || !email || !password || !accountType) return { error: "Please fill in all fields." };
  if (!["student", "educator", "healthcare_professional"].includes(accountType)) return { error: "Please select a valid account type." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== confirmPassword) return { error: "Passwords do not match." };
  if (!educationalDisclaimerAccepted || !termsAccepted) return { error: "Please accept both required acknowledgements to create an account." };
  if (accountType === "student" && (!fieldOfStudy || !institution || !yearOfStudy)) return { error: "Please complete your student details." };
  if (accountType === "educator" && (!educatorRole || !institution)) return { error: "Please complete your educator details." };
  if (accountType === "healthcare_professional" && !profession) return { error: "Please select your profession." };
  if (institution && !REGISTERABLE_INSTITUTIONS.has(institution)) return { error: "Please select an institution from the list." };

  const selectedProfession = accountType === "student" ? fieldOfStudy : accountType === "educator" ? educatorRole : profession;
  const studyYear = accountType === "student" ? yearOfStudy : "";

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${await siteOrigin()}/auth/confirm?next=/onboarding`,
        data: {
          full_name: fullName, account_type: accountType, field_of_study: fieldOfStudy, institution,
          year_of_study: yearOfStudy, educator_role: educatorRole, profession: selectedProfession, onboarded: false,
        },
      },
    });
    if (error) return { error: error.message };
    if (!data.session) return { message: "Check your email to confirm your account, then you'll continue to onboarding." };
    revalidatePath("/", "layout");
    redirect("/onboarding");
  }

  const demoAccountType = accountType === "healthcare_professional" ? "professional" : accountType === "educator" ? "educator" : "student";
  await writeDemoProfile({ name: fullName, email, accountType: demoAccountType, profession: selectedProfession, institution, studyYear, onboarded: false, plan: "free" });
  await startDemoSession("student");
  revalidatePath("/", "layout");
  redirect("/onboarding");
}

/** Demo-mode stand-in for Google OAuth when Supabase is not configured. */
export async function continueWithGoogleDemo(intent: "signin" | "signup") {
  const saved = await readDemoProfile();
  if (intent === "signup" || !saved?.email) {
    await writeDemoProfile({ name: "Google Student", email: "google.student@gmail.com", onboarded: false, plan: "free" });
  }
  await startDemoSession("student");
  revalidatePath("/", "layout");
  redirect(intent === "signup" ? "/onboarding" : "/dashboard");
}

export async function logout() {
  // The demo profile cookie is kept so a returning demo user signs back in to the same account.
  (await cookies()).delete(DEMO_ROLE_COOKIE);
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  revalidatePath("/", "layout");
  redirect("/");
}

export async function requestPasswordReset(_prevState: AuthActionState | undefined, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email) return { error: "Please enter your email address." };
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${await siteOrigin()}/auth/confirm?next=/reset-password` });
    if (error) return { error: error.message };
  }
  if (!isSupabaseConfigured()) return { message: `Demo mode: no email is sent. In the live product a reset link would be emailed to ${email}.` };
  return { message: `If an account exists for ${email}, a password reset link is on its way.` };
}

export async function updatePassword(_prevState: AuthActionState | undefined, formData: FormData): Promise<AuthActionState> {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== confirmPassword) return { error: "Passwords do not match." };
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return { error: error.message };
  }
  return { message: isSupabaseConfigured() ? "Your password has been updated." : "Demo mode: your new password was validated but not stored. Demo accounts accept any password." };
}

export async function completeOnboarding(_prevState: AuthActionState | undefined, formData: FormData): Promise<AuthActionState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const profession = String(formData.get("profession") ?? "").trim();
  const experience = String(formData.get("experience") ?? "").trim();
  const goal = String(formData.get("goal") ?? "").trim();
  if (!profession || !experience || !goal) return { error: "Please answer all three questions to continue." };
  await updateCurrentUser({ profession, experience, goal });
  redirect("/subscription");
}

export async function confirmPlan(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const plan = String(formData.get("plan") ?? "");
  if (!isPlanId(plan)) redirect("/subscription");
  await updateCurrentUser({ plan, planStartedAt: new Date().toISOString().slice(0, 10), onboarded: true });
  revalidatePath("/", "layout");
  redirect(user.onboarded ? "/profile?tab=billing&updated=1" : "/dashboard?welcome=1");
}

export async function updateProfile(_prevState: AuthActionState | undefined, formData: FormData): Promise<AuthActionState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Please enter your name." };
  await updateCurrentUser({
    name,
    profession: String(formData.get("profession") ?? "").trim(),
    institution: String(formData.get("institution") ?? "").trim(),
    studyYear: String(formData.get("studyYear") ?? "").trim(),
  });
  revalidatePath("/", "layout");
  return { message: "Your details have been saved." };
}
