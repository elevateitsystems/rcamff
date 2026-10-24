import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { SessionProvider } from "./SessionProvider";
import { PreferenceEffects } from "./PreferenceEffects";
import type { SessionUser } from "@/lib/session";

export function AppShell({ user, children }: { user: SessionUser; children: ReactNode }) {
  return (
    <SessionProvider user={user}>
      <PreferenceEffects />
      <Sidebar user={user} />
      <MobileNav user={user} />
      <main className="min-w-0 overflow-x-clip pt-16 lg:pl-80 lg:pt-0">{children}</main>
    </SessionProvider>
  );
}
