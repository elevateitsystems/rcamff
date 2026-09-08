"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface AuthActionState {
  error?: string;
  message?: string;
}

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
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "student");

  if (!fullName || !email || !password) {
    return { error: "Please fill in all fields." };
  }

  const cookieStore = await cookies();
  cookieStore.set("writexray_demo_role", role, { path: "/" });

  revalidatePath("/", "layout");
  redirect("/onboarding");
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
