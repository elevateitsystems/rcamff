import { redirect } from "next/navigation";
import { AppShell } from "@/app/components/AppShell";
import { getCurrentUser } from "@/lib/session";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  // New members finish onboarding and choose their access before entering the platform.
  if (!user.onboarded) redirect("/onboarding");

  return <AppShell user={user}>{children}</AppShell>;
}
