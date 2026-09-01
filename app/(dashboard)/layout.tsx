import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/app/components/AppShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // Proxy already gates every request that reaches this layout, but data
  // access still re-verifies the session close to the data it renders.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const userName = profile?.full_name || user.email || "Account";
  const userEmail = user.email ?? "";

  return (
    <AppShell isAuthenticated userName={userName} userEmail={userEmail}>
      {children}
    </AppShell>
  );
}
