import { AppShell } from "@/app/components/AppShell";
import { PublicHeader } from "@/app/components/PublicHeader";
import { Footer } from "@/app/(marketing)/components/Footer";
import { getCurrentUser } from "@/lib/session";

// Reporting Toolkit, Glossary and Knowledge Base are learning resources: signed-in
// users get the left sidebar like the rest of the app, while the routes stay public
// (see sitemap/robots) with the marketing header for visitors who are not signed in.
export default async function LearningLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (user) return <AppShell user={user}>{children}</AppShell>;

  return (
    <div className="flex min-h-screen flex-col bg-background text-white">
      <PublicHeader isAuthenticated={false} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
