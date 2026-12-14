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

/** Shown instead of the login page when a signed-in member's session check fails because the backend is unreachable. */
function ConnectionProblem({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 text-center text-white">
      <div className="max-w-md rounded-2xl border border-border-subtle bg-surface p-8">
        <h1 className="text-xl font-bold">We can&apos;t reach WriteXrayReports</h1>
        <p className="mt-2 text-sm leading-6 text-white/60">You&apos;re still signed in. Check your connection and try again — your work is safe.</p>
        <button type="button" onClick={onRetry} className="mt-6 rounded-lg bg-brand-500 px-5 py-2.5 text-xs font-bold text-background hover:brightness-110">Try again</button>
      </div>
    </div>
  );
}

/** Protects a route: signed-out visitors go to login and return afterwards. */
export function RequireAuth({ children, role }: { children: (user: SessionUser) => ReactNode; role?: "admin" }) {
  const { user, ready, unavailable, retry } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const redirect = !ready || unavailable ? null : !user ? `/login?redirectTo=${encodeURIComponent(pathname)}` : role && user.role !== role ? "/student/dashboard" : null;

  useEffect(() => {
    if (user) signOutState.active = false;
    if (redirect && (user || !signOutState.active)) router.replace(redirect);
  }, [redirect, router, user]);

  if (ready && unavailable) return <ConnectionProblem onRetry={retry} />;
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
    // Same-site paths only: "//host" and "/\\host" are read by browsers as another origin, so they (and control
    // characters) are rejected.
    const safe = !!target && /^\/(?![/\\])[^\\\u0000-\u001f]*$/.test(target);
    router.replace(safe ? target! : homeFor(user));
  }, [ready, router, user]);

  if (user) return <Pending />;
  return <>{children}</>;
}
