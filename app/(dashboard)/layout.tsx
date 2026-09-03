import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/app/components/AppShell";
import { cookies } from "next/headers";
import { getMockUserFromRole } from "@/lib/auth-demo";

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
  const demoRole = cookieStore.get("writexray_demo_role")?.value || "student";
  const mockUser = getMockUserFromRole(demoRole);

  const userName = user?.user_metadata?.full_name || mockUser?.name || "Sarah Jenkins";
  const userEmail = user?.email || mockUser?.email || "student@writexray.edu.au";

  return (
    <AppShell isAuthenticated userName={userName} userEmail={userEmail}>
      {children}
    </AppShell>
  );
}
