"use client";

// Session tokens from POST /auth/login and /auth/refresh. The backend returns both tokens in the
// response body (it does not set cookies), so they are kept in this browser's storage. The access
// token is short-lived; the refresh token is rotated on every refresh and works only once.

export interface SessionTokens {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

const KEY = "wxr:session:tokens";
const CHANGE_EVENT = "wxr-session-change";
let cached: SessionTokens | null | undefined;

export function readTokens(): SessionTokens | null {
  if (typeof window === "undefined") return null;
  if (cached !== undefined) return cached;
  try {
    const raw = window.localStorage.getItem(KEY);
    cached = raw ? (JSON.parse(raw) as SessionTokens) : null;
  } catch {
    cached = null;
  }
  return cached;
}

export function writeTokens(tokens: SessionTokens | null) {
  cached = tokens;
  try {
    if (tokens) window.localStorage.setItem(KEY, JSON.stringify(tokens));
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage disabled (private mode): the session then lasts for this page only.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

/** Runs when tokens change in this tab or another tab (logout elsewhere, refresh rotation). */
export function onTokensChange(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cached = undefined;
    callback();
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export const hasSession = () => !!readTokens();
