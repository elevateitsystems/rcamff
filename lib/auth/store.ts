"use client";

import { toast } from "@/lib/toast";
import { useMemo, useSyncExternalStore } from "react";
import type { ProfileFields, SessionUser } from "@/lib/session";
import { apiUrl } from "@/lib/api/config";
import { errorMessage } from "@/lib/api/errors";
import { refreshSession } from "@/lib/api/client";
import { clearQueries, invalidate, setQueryData, useQuery } from "@/lib/api/query";
import { authApi, meApi } from "@/lib/api/services";
import { onTokensChange, readTokens, writeTokens } from "@/lib/api/tokens";
import type { RegisterRequest, SessionUserView, UserResponse } from "@/lib/api/types";
import { useHydrated } from "@/lib/store/local";

// Authentication against the WriteXrayReports backend. POST /auth/login returns an access token and a
// rotating refresh token (see lib/api/client.ts); the signed-in user comes from GET /auth/me.

export type AuthResult = { ok: true; user: SessionUser } | { ok: false; error: string; code?: string };

const ME_KEY = "auth/me";

export function toSessionUser(view: SessionUserView): SessionUser {
  return {
    id: view.id,
    name: view.name,
    email: view.email,
    role: view.role,
    accountType: view.accountType ?? "student",
    profession: view.profession ?? "",
    institution: view.institution ?? "",
    studyYear: view.studyYear ?? "",
    experience: view.experience ?? "",
    goal: view.goal ?? "",
    onboarded: true,
    plan: view.plan ?? "free",
    planStartedAt: view.planStartedAt,
    status: view.status ?? "active",
  };
}

// When the session ends anywhere (logout, rejected refresh token, another tab), forget cached data.
let watching = false;
let hadSession = false;
function watchSession() {
  if (watching || typeof window === "undefined") return;
  watching = true;
  hadSession = !!readTokens();
  onTokensChange(() => {
    const has = !!readTokens();
    if (hadSession !== has) clearQueries();
    hadSession = has;
  });
}

const subscribeTokens = (callback: () => void) => {
  watchSession();
  return onTokensChange(callback);
};

/** The access token's presence, reactive across tabs. */
export function useHasSession() {
  return useSyncExternalStore(subscribeTokens, () => !!readTokens(), () => false);
}

export interface AuthState {
  /** The signed-in user, or null when signed out. */
  user: SessionUser | null;
  /** False during server rendering and until the session has been checked with the backend. */
  ready: boolean;
  /** True when the user is signed in but the session check could not reach the backend (network or server error). */
  unavailable?: boolean;
  /** Repeats the session check. */
  retry?: () => void;
}

export function useAuthState(): AuthState {
  const hydrated = useHydrated();
  const hasSession = useHasSession();
  const me = useQuery<UserResponse>(hasSession ? ME_KEY : null, authApi.me);
  const user = useMemo(() => (me.data?.user ? toSessionUser(me.data.user) : null), [me.data]);
  // A rejected token (401) ends the session in the API client, so an error here with tokens still present means the
  // backend could not be reached: keep the session and offer a retry instead of treating the member as signed out.
  const unavailable = hasSession && !me.data && !!me.error;
  return { user: hasSession ? user : null, ready: hydrated && (!hasSession || !!me.data || !!me.error), unavailable, retry: () => void me.refetch() };
}

export async function login(email: string, password: string): Promise<AuthResult> {
  if (!email.trim() || !password) return { ok: false, error: "Please enter your email and password." };
  try {
    const result = await authApi.login(email.trim().toLowerCase(), password);
    clearQueries();
    writeTokens({ accessToken: result.accessToken, accessTokenExpiresAt: result.accessTokenExpiresAt, refreshToken: result.refreshToken, refreshTokenExpiresAt: result.refreshTokenExpiresAt });
    setQueryData<UserResponse>(ME_KEY, { user: result.user });
    return { ok: true, user: toSessionUser(result.user) };
  } catch (error) {
    return { ok: false, error: errorMessage(error, "We couldn't log you in. Please try again."), code: (error as { code?: string }).code };
  }
}

export type RegisterInput = Omit<RegisterRequest, "accountType"> & { accountType: "student" };

/** Creates a student account (the backend does not sign the new member in). */
export async function register(input: RegisterInput): Promise<AuthResult> {
  try {
    const { user } = await authApi.register({ ...input, email: input.email.trim().toLowerCase(), name: input.name.trim() });
    return { ok: true, user: toSessionUser(user) };
  } catch (error) {
    return { ok: false, error: errorMessage(error, "We couldn't create your account. Please try again."), code: (error as { code?: string }).code };
  }
}

/** Ends the session on the backend (best effort) and locally. */
export async function logout() {
  let tokens = readTokens();
  // POST /auth/logout needs a valid access token. If it has lapsed, trade the refresh token for a new pair first,
  // otherwise the server could not revoke the refresh token and it would stay usable until it expires.
  if (tokens && Date.parse(tokens.accessTokenExpiresAt) - Date.now() < 5_000) {
    tokens = await refreshSession(tokens).catch(() => null);
  }
  writeTokens(null);
  clearQueries();
  toast("You've been signed out safely.", "info", { title: "Signed out" });
  if (tokens) await fetchLogout(tokens.accessToken, tokens.refreshToken).catch(() => undefined);
}

async function fetchLogout(accessToken: string, refreshToken: string) {
  await fetch(apiUrl("/auth/logout"), { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` }, body: JSON.stringify({ refreshToken }) });
}

/** Updates the signed-in member's own profile (PATCH /me). */
export async function updateUser(changes: ProfileFields): Promise<SessionUser> {
  const { user } = await meApi.updateProfile(changes);
  setQueryData<UserResponse>(ME_KEY, { user });
  return toSessionUser(user);
}

/** Reloads the signed-in user (e.g. after a plan change). */
export function refreshUser() {
  invalidate(ME_KEY);
}

/** Emails a reset link. Always succeeds for a valid email (the backend never reveals whether an account exists). */
export async function requestPasswordReset(email: string) {
  return authApi.forgotPassword(email.trim().toLowerCase());
}

/** Sets a new password with the emailed single-use token (signs out every device). */
export async function resetPassword(token: string, password: string) {
  return authApi.resetPassword(token, password);
}

/** Changes the password of the signed-in member (signs out other devices). */
export async function changePassword(currentPassword: string, newPassword: string) {
  return authApi.changePassword(currentPassword, newPassword);
}
