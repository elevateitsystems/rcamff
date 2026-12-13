"use client";

import { apiUrl } from "./config";
import { ApiError, type ApiErrorCode } from "./errors";
import { readTokens, writeTokens, type SessionTokens } from "./tokens";
import { trackActivity } from "./activity";
import { isBackground, notifyError, notifySuccess } from "./notify";

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** JSON-serialisable body, or FormData for uploads. */
  body?: unknown;
  /** Attach the access token (default true). Public endpoints still work without a session. */
  auth?: boolean;
  idempotencyKey?: string;
  signal?: AbortSignal;
  query?: Record<string, string | number | boolean | null | undefined>;
  /** Success toast override: false for none, or custom wording. Defaults come from lib/api/notify.ts. */
  successToast?: false | { title?: string; message: string };
  /** Suppress the automatic error toast (the caller shows the failure itself). */
  silent?: boolean;
}

interface AuthTokensResponse extends SessionTokens {
  tokenType: string;
  expiresIn: number;
  user: unknown;
}

/** Refresh slightly before expiry so a request never starts with an access token about to lapse. */
const EXPIRY_MARGIN_MS = 30_000;
let refreshing: Promise<SessionTokens | null> | null = null;

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const url = apiUrl(path);
  if (!query) return url;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== null && value !== "") params.set(key, String(value));
  const search = params.toString();
  return search ? `${url}?${search}` : url;
}

async function toApiError(response: Response): Promise<ApiError> {
  let code: ApiErrorCode = "UNKNOWN";
  let message = response.status >= 500 ? "Something went wrong on our side. Please try again." : "The request could not be completed.";
  let fields: Record<string, string> | undefined;
  try {
    const body = (await response.json()) as { error?: { code?: ApiErrorCode; message?: string; fields?: Record<string, string> } };
    if (body?.error) {
      code = body.error.code ?? code;
      message = body.error.message || message;
      fields = body.error.fields;
    }
  } catch {
    // Non-JSON error body (e.g. a proxy error page).
  }
  if (code === "UNKNOWN" && response.status === 401) code = "UNAUTHENTICATED";
  if (code === "UNKNOWN" && response.status === 404) code = "NOT_FOUND";
  if (code === "UNKNOWN" && response.status === 429) code = "RATE_LIMITED";
  return new ApiError(response.status, code, message, fields);
}

async function send(path: string, options: RequestOptions, accessToken: string | null) {
  const headers: Record<string, string> = { Accept: "application/json" };
  let body: BodyInit | undefined;
  if (options.body instanceof FormData) body = options.body;
  else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (options.idempotencyKey) headers["Idempotency-Key"] = options.idempotencyKey;
  try {
    return await fetch(buildUrl(path, options.query), { method: options.method ?? "GET", headers, body, signal: options.signal, cache: "no-store" });
  } catch (error) {
    if ((error as Error)?.name === "AbortError") throw error;
    throw new ApiError(0, "NETWORK_ERROR", "We couldn't reach WriteXrayReports. Check your connection and try again.");
  }
}

async function doRefresh(stale: SessionTokens): Promise<SessionTokens | null> {
  // Another tab may already have rotated the refresh token: use its result instead of reusing ours
  // (re-using a spent refresh token makes the backend sign this device out).
  const latest = readLatestTokens();
  if (latest && latest.refreshToken !== stale.refreshToken) return latest;
  const response = await send("/auth/refresh", { method: "POST", body: { refreshToken: stale.refreshToken }, auth: false }, null);
  if (!response.ok) {
    const error = await toApiError(response);
    // Only a rejected refresh token ends the session; network or server errors keep it for a retry.
    if (response.status === 401 || response.status === 403) writeTokens(null);
    throw error;
  }
  const data = (await response.json()) as AuthTokensResponse;
  const tokens: SessionTokens = { accessToken: data.accessToken, accessTokenExpiresAt: data.accessTokenExpiresAt, refreshToken: data.refreshToken, refreshTokenExpiresAt: data.refreshTokenExpiresAt };
  writeTokens(tokens);
  return tokens;
}

function readLatestTokens(): SessionTokens | null {
  try {
    const raw = window.localStorage.getItem("wxr:session:tokens");
    return raw ? (JSON.parse(raw) as SessionTokens) : null;
  } catch {
    return readTokens();
  }
}

/** Single-flight refresh, serialised across tabs with the Web Locks API when available. */
export function refreshSession(stale: SessionTokens): Promise<SessionTokens | null> {
  if (refreshing) return refreshing;
  const run = () => doRefresh(stale);
  const locks = typeof navigator !== "undefined" && "locks" in navigator ? navigator.locks : undefined;
  const pending: Promise<SessionTokens | null> = locks ? (locks.request("wxr-token-refresh", run) as unknown as Promise<SessionTokens | null>) : run();
  const shared = pending.finally(() => {
    refreshing = null;
  });
  refreshing = shared;
  return shared;
}

async function validAccessToken(): Promise<string | null> {
  const tokens = readTokens();
  if (!tokens) return null;
  if (Date.parse(tokens.accessTokenExpiresAt) - Date.now() > EXPIRY_MARGIN_MS) return tokens.accessToken;
  const refreshed = await refreshSession(tokens);
  return refreshed?.accessToken ?? null;
}

/**
 * Calls the backend and returns the parsed JSON body (undefined for 204). Throws ApiError.
 * Expired access tokens are refreshed once and the request is retried.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method ?? "GET";
  const work = performRequest<T>(path, options);
  const tracked = isBackground(method, path) ? work : trackActivity(work);
  try {
    const result = await tracked;
    notifySuccess(method, path, options.successToast);
    return result;
  } catch (error) {
    notifyError(method, path, error, options.silent);
    throw error;
  }
}

async function performRequest<T>(path: string, options: RequestOptions): Promise<T> {
  const useAuth = options.auth !== false;
  let token = useAuth ? await validAccessToken().catch(() => readTokens()?.accessToken ?? null) : null;
  let response = await send(path, options, token);

  if (response.status === 401 && useAuth && token) {
    const error = await toApiError(response.clone());
    if (error.code === "TOKEN_EXPIRED" || error.code === "UNAUTHENTICATED") {
      const tokens = readTokens();
      const refreshed = tokens ? await refreshSession(tokens).catch(() => null) : null;
      token = refreshed?.accessToken ?? null;
      // A rejected refresh token already ended the session in doRefresh; a network failure keeps it.
      if (!token) throw error;
      response = await send(path, options, token);
    }
  }

  if (!response.ok) {
    const error = await toApiError(response);
    if (response.status === 401 && useAuth && readTokens()) writeTokens(null);
    throw error;
  }
  if (response.status === 204) return undefined as T;
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export const api = {
  get: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) => apiRequest<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) => apiRequest<T>(path, { ...options, method: "POST", body }),
  put: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) => apiRequest<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) => apiRequest<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) => apiRequest<T>(path, { ...options, method: "DELETE" }),
};

/** A random key for Idempotency-Key headers (one per user action, reused on retries of that action). */
export function newIdempotencyKey() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `idem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
