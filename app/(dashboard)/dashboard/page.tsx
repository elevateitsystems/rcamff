import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { getMockUserFromRole } from "@/lib/auth-demo";
import { ReferenceDashboard } from "../admin/page";

export default async function StudentDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const cookieStore = await cookies();
  const demoRole = cookieStore.get("writexray_demo_role")?.value;
  const mockUser = getMockUserFromRole(demoRole);

  const fullName = user?.user_metadata?.full_name || mockUser?.name || "Student";
  const firstName = fullName.split(" ")[0];

  return <ReferenceDashboard firstName={firstName} startReportHref="/cases" />;
}
