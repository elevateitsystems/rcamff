import { createClient } from "@/lib/supabase/server";
import { PublicHeader } from "@/app/components/PublicHeader";
import { cookies } from "next/headers";
import { getMockUserFromRole } from "@/lib/auth-demo";
import { Footer } from "./components/Footer";

export default async function MarketingLayout({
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

  const isAuthenticated = !!(user || mockUser);
  const userName = user?.user_metadata?.full_name || mockUser?.name;
  const userEmail = user?.email || mockUser?.email;

  return (
    <div className="min-h-screen flex flex-col bg-background text-white">
      <PublicHeader
        isAuthenticated={isAuthenticated}
        userName={userName}
        userEmail={userEmail}
      />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
