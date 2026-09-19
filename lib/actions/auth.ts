"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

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

export async function login(
  _prevState: AuthActionState | undefined,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const redirectTo = String(formData.get("redirectTo") ?? "") || "/dashboard";

  if (!email || !password) {
    return { error: "Please enter your email and password." };
  }

  const cookieStore = await cookies();

  // Support instant demo login routes
  if (email.includes("admin")) {
    cookieStore.set("writexray_demo_role", "admin", { path: "/" });
    revalidatePath("/", "layout");
    redirect("/admin");
  } else if (email.includes("chiro")) {
    cookieStore.set("writexray_demo_role", "chiro", { path: "/" });
    revalidatePath("/", "layout");
    redirect("/dashboard");
  } else if (email.includes("podiatry")) {
    cookieStore.set("writexray_demo_role", "podiatry", { path: "/" });
    revalidatePath("/", "layout");
    redirect("/dashboard");
  } else if (email.includes("student") || email.length > 0) {
    cookieStore.set("writexray_demo_role", "student", { path: "/" });
    revalidatePath("/", "layout");
    redirect("/dashboard");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect(redirectTo);
}

export async function signup(
  _prevState: AuthActionState | undefined,
  formData: FormData,
): Promise<AuthActionState> {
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

  if (!fullName || !email || !password || !accountType) {
    return { error: "Please fill in all fields." };
  }
  if (!["student", "educator", "healthcare_professional"].includes(accountType)) return { error: "Please select a valid account type." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== confirmPassword) return { error: "Passwords do not match." };
  if (!educationalDisclaimerAccepted || !termsAccepted) return { error: "Please accept both required acknowledgements to create an account." };
  if (accountType === "student" && (!fieldOfStudy || !institution || !yearOfStudy)) return { error: "Please complete your student details." };
  if (accountType === "educator" && (!educatorRole || !institution)) return { error: "Please complete your educator details." };
  if (accountType === "healthcare_professional" && !profession) return { error: "Please select your profession." };
  if (institution && !REGISTERABLE_INSTITUTIONS.has(institution)) return { error: "Please select an institution from the list." };

  const cookieStore = await cookies();
  const selectedProfession = accountType === "student" ? fieldOfStudy : profession;
  const demoRole = selectedProfession === "Chiropractic"
    ? "chiro"
    : selectedProfession === "Podiatry"
      ? "podiatry"
      : "student";

  // Registration is intentionally demo-only for now: no Supabase user, email,
  // or verification request is created.
  cookieStore.set("writexray_demo_role", demoRole, { path: "/" });
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("writexray_demo_role");

  const supabase = await createClient();
  if (supabase.auth?.signOut) {
    await supabase.auth.signOut();
  }

  revalidatePath("/", "layout");
  redirect("/");
}
