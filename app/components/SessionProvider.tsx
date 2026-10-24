"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Ban } from "lucide-react";
import type { SessionUser } from "@/lib/session";
import { signOutState } from "./RouteGuards";
import { logout, useAuthState, type AuthState } from "@/lib/auth/store";
import { findUser, registerActivity, useUsers } from "@/lib/store/users";

const AuthContext = createContext<AuthState>({ user: null, ready: false });

/** Provides the localStorage demo session to the whole app. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const state = useAuthState();
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

/** Signs out and returns to the home page. */
export function useLogout() {
  const router = useRouter();
  return () => {
    signOutState.active = true;
    router.replace("/");
    logout();
    window.setTimeout(() => { signOutState.active = false; }, 3000);
  };
}

/** Records activity for the member registry and blocks suspended accounts. */
export function SessionGate({ user, children }: { user: SessionUser; children: ReactNode }) {
  const users = useUsers();
  const signOut = useLogout();
  const suspended = findUser(users, user.id, user.email)?.status === "suspended";

  useEffect(() => {
    registerActivity({ id: user.id, name: user.name, email: user.email, role: user.role, plan: user.plan });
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
            <button type="button" onClick={signOut} className="rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold">Log out</button>
          </div>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}

/** The signed-in user for client components inside the app shell. */
export function useSessionUser() {
  const { user } = useAuth();
  if (!user) throw new Error("useSessionUser must be used inside a signed-in layout.");
  return user;
}

/** The signed-in user, or null on public pages or while signed out. */
export function useOptionalSessionUser() {
  return useAuth().user;
}
