import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/app/components/AppShell";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let userName: string | undefined;
  let userEmail: string | undefined;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .single();

    userName = profile?.full_name || user.email || "Account";
    userEmail = user.email ?? "";
  }

  return (
    <AppShell isAuthenticated={!!user} userName={userName} userEmail={userEmail}>
      {children}
    </AppShell>
  );
}
