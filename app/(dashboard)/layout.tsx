"use client";

import { AppShell } from "@/app/components/AppShell";
import { RequireAuth } from "@/app/components/RouteGuards";

// Every dashboard route needs a signed-in session; each member goes straight to their dashboard.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <RequireAuth>{(user) => <AppShell user={user}>{children}</AppShell>}</RequireAuth>;
}
