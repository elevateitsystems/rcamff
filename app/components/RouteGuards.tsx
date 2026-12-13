"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { SessionUser } from "@/lib/session";
import { useAuth } from "./SessionProvider";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

export function homeFor(user: SessionUser) {
  return user.role === "admin" ? "/admin/dashboard" : "/student/dashboard";
}

/** Set while signing out so the guard does not bounce the visitor to the login page. */
export const signOutState = { active: false };

const Pending = () => <BrandLoader variant="screen" label="Loading" />;

/** Protects a route: signed-out visitors go to login and return afterwards. */
export function RequireAuth({ children, role }: { children: (user: SessionUser) => ReactNode; role?: "admin" }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const redirect = !ready ? null : !user ? `/login?redirectTo=${encodeURIComponent(pathname)}` : role && user.role !== role ? "/student/dashboard" : null;

  useEffect(() => {
    if (user) signOutState.active = false;
    if (redirect && (user || !signOutState.active)) router.replace(redirect);
  }, [redirect, router, user]);

  if (!ready || !user || redirect) return <Pending />;
  return <>{children(user)}</>;
}

/** Login, sign-up and password pages are for signed-out visitors only. */
export function GuestOnly({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready || !user) return;
    // After logging in, return to the page the visitor was trying to reach.
    const target = new URLSearchParams(window.location.search).get("redirectTo");
    const safe = target && target.startsWith("/") && !target.startsWith("//");
    router.replace(safe ? target : homeFor(user));
  }, [ready, router, user]);

  if (user) return <Pending />;
  return <>{children}</>;
}
