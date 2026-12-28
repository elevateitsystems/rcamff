"use client";

import { RequireAuth } from "@/app/components/RouteGuards";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <RequireAuth role="admin">{() => children}</RequireAuth>;
}
