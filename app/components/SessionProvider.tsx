"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { Ban } from "lucide-react";
import type { SessionUser } from "@/lib/session";
import { logout } from "@/lib/actions/auth";
import { findUser, registerActivity, useUsers } from "@/lib/store/users";

const SessionContext = createContext<SessionUser | null>(null);

export function SessionProvider({ user, children }: { user: SessionUser | null; children: ReactNode }) {
  const users = useUsers();
  const suspended = !!user && findUser(users, user.id, user.email)?.status === "suspended";

  useEffect(() => {
    if (user) registerActivity({ id: user.id, name: user.name, email: user.email, role: user.role, plan: user.plan });
  }, [user]);

  if (suspended) {
    return (
      <div className="grid min-h-screen place-items-center bg-background px-4 text-center text-white">
        <div className="max-w-md rounded-2xl border border-border-subtle bg-surface p-8">
          <Ban className="mx-auto h-10 w-10 text-red-300" />
          <h1 className="mt-4 text-xl font-bold">Your account is suspended</h1>
          <p className="mt-2 text-sm leading-6 text-white/60">Access to WriteXrayReports has been paused for this account. Please contact support if you think this is a mistake.</p>
          <div className="mt-6 flex justify-center gap-3">
            <a href="mailto:help@writexrayreports.com" className="rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background">Contact support</a>
            <form action={logout}><button type="submit" className="rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold">Log out</button></form>
          </div>
        </div>
      </div>
    );
  }

  return <SessionContext.Provider value={user}>{children}</SessionContext.Provider>;
}

/** The signed-in user for client components inside the app shell. */
export function useSessionUser() {
  const user = useContext(SessionContext);
  if (!user) throw new Error("useSessionUser must be used inside a signed-in layout.");
  return user;
}

/** The signed-in user, or null on public pages (e.g. learning resources viewed while signed out). */
export function useOptionalSessionUser() {
  return useContext(SessionContext);
}
