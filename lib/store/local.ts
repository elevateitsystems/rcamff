"use client";

import { useCallback, useSyncExternalStore } from "react";

// Browser persistence for Phase 1. Every read/write goes through these helpers so the
// storage backend can later be swapped for a real backend without touching the pages.

const CHANGE_EVENT = "wxr-store-change";
const cache = new Map<string, { raw: string | null; value: unknown }>();

function safeGet(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function readValue<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = safeGet(key);
  const cached = cache.get(key);
  if (cached && cached.raw === raw) return cached.value as T;
  let value: T = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

/** Saves a value. Returns false when the browser refused it (storage full or disabled). */
export function writeValue<T>(key: string, value: T): boolean {
  let saved = true;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or disabled (private mode).
    saved = false;
  }
  if (saved) window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: key }));
  return saved;
}

export function removeValue(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Best effort.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: key }));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

/** Reactive localStorage value. Returns `fallback` during SSR and until the client hydrates. */
export function useStoredValue<T>(key: string, fallback: T): T {
  const getSnapshot = useCallback(() => readValue(key, fallback), [key, fallback]);
  const getServerSnapshot = useCallback(() => fallback, [fallback]);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** True once the component is running in the browser (lets pages show loading vs. empty states). */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function createId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/** Removes every stored key that starts with one of the prefixes (used by "Reset demo data"). */
export function clearKeys(prefixes: string[]) {
  try {
    const keys: string[] = [];
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (key && prefixes.some((prefix) => key.startsWith(prefix))) keys.push(key);
    }
    keys.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Best effort.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: "*" }));
}
