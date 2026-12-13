"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

// A small shared cache for API reads: one request per key at a time, results shared by every
// component that asks for the same key, invalidation after writes, and a full reset on sign-out.

export interface QueryState<T> {
  data: T | undefined;
  error: unknown;
  /** True while the first response for this key is still pending. */
  loading: boolean;
  /** True whenever a request for this key is in flight (including background refreshes). */
  fetching: boolean;
  refetch: () => Promise<T | undefined>;
}

interface Entry {
  data?: unknown;
  error?: unknown;
  hasData: boolean;
  fetching: boolean;
  stale: boolean;
  promise?: Promise<unknown>;
}

const entries = new Map<string, Entry>();
const listeners = new Set<() => void>();
let generation = 0;

const notify = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const update = (key: string, changes: Partial<Entry>) => {
  const current = entries.get(key) ?? { hasData: false, fetching: false, stale: true };
  entries.set(key, { ...current, ...changes });
  notify();
};

/** Fetches a key (sharing any request already in flight) and stores the result. */
export function fetchQuery<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const existing = entries.get(key);
  if (existing?.promise) return existing.promise as Promise<T>;
  const startedIn = generation;
  const promise = fetcher().then(
    (data) => {
      if (startedIn === generation) update(key, { data, error: undefined, hasData: true, fetching: false, stale: false, promise: undefined });
      return data;
    },
    (error) => {
      if (startedIn === generation) update(key, { error, fetching: false, stale: false, promise: undefined });
      throw error;
    },
  );
  update(key, { fetching: true, promise });
  return promise;
}

/** Marks matching keys stale; mounted queries refetch them. */
export function invalidate(match: string | ((key: string) => boolean)) {
  const test = typeof match === "string" ? (key: string) => key === match || key.startsWith(`${match}/`) || key.startsWith(`${match}?`) : match;
  let changed = false;
  for (const [key, entry] of entries) {
    if (test(key)) {
      entries.set(key, { ...entry, stale: true });
      changed = true;
    }
  }
  if (changed) notify();
}

/** Writes a value into the cache (optimistic updates and responses that already contain the new state). */
export function setQueryData<T>(key: string, updater: T | ((current: T | undefined) => T)) {
  const current = entries.get(key)?.data as T | undefined;
  const data = typeof updater === "function" ? (updater as (value: T | undefined) => T)(current) : updater;
  update(key, { data, hasData: true, error: undefined });
}

export function getQueryData<T>(key: string): T | undefined {
  return entries.get(key)?.data as T | undefined;
}

/** Drops every cached response (used on sign-in and sign-out so no user sees another's data). */
export function clearQueries() {
  generation += 1;
  entries.clear();
  notify();
}

const EMPTY: Entry = { hasData: false, fetching: false, stale: true };

/**
 * Reads `key` from the cache and fetches it when missing or stale. Pass `null` as the key to
 * disable the query (e.g. while signed out).
 */
export function useQuery<T>(key: string | null, fetcher: () => Promise<T>): QueryState<T> {
  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });
  const getSnapshot = useCallback(() => (key ? entries.get(key) ?? EMPTY : EMPTY), [key]);
  const entry = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  useEffect(() => {
    if (!key) return;
    const current = entries.get(key);
    if (current && (!current.stale || current.fetching)) return;
    fetchQuery(key, () => fetcherRef.current()).catch(() => undefined);
  }, [key, entry.stale, entry.fetching]);

  const refetch = useCallback(async () => {
    if (!key) return undefined;
    const current = entries.get(key);
    if (current) entries.set(key, { ...current, stale: true, promise: undefined });
    return fetchQuery(key, () => fetcherRef.current()).catch(() => undefined) as Promise<T | undefined>;
  }, [key]);

  return {
    data: entry.data as T | undefined,
    error: entry.error,
    loading: !!key && !entry.hasData && !entry.error,
    fetching: entry.fetching,
    refetch,
  };
}
