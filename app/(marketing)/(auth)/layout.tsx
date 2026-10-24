import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

// Login, sign-up and forgot-password are for signed-out visitors only.
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (user) redirect(!user.onboarded ? "/onboarding" : user.role === "admin" ? "/admin" : "/dashboard");
  return children;
}
