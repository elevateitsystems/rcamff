import { PublicHeader } from "@/app/components/PublicHeader";
import { SessionProvider } from "@/app/components/SessionProvider";
import { getCurrentUser } from "@/lib/session";
import { Footer } from "./components/Footer";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  return (
    <SessionProvider user={user}>
      <div className="min-h-screen flex flex-col bg-background text-white">
        <PublicHeader isAuthenticated={!!user} userName={user?.name} dashboardHref={user ? (user.onboarded ? (user.role === "admin" ? "/admin" : "/dashboard") : "/onboarding") : undefined} />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </SessionProvider>
  );
}
