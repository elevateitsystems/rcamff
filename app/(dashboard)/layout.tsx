import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/app/components/AppShell";
import { cookies } from "next/headers";
import { getMockUserFromRole } from "@/lib/auth-demo";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const cookieStore = await cookies();
  const demoRole = cookieStore.get("writexray_demo_role")?.value;
  const mockUser = getMockUserFromRole(demoRole);

  // Redirect to login if neither real user nor demo session exists
  if (!user && !mockUser) {
    redirect("/login");
  }

  const userName = user?.user_metadata?.full_name || mockUser?.name || "Student";
  const userEmail = user?.email || mockUser?.email || "";

  return (
    <AppShell isAuthenticated userName={userName} userEmail={userEmail}>
      {children}
    </AppShell>
  );
}
