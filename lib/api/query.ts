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
  /** Bumped by every write (invalidate, setQueryData, refetch) so responses requested earlier can be recognised as outdated. */
  version: number;
  /** When the cached data was last confirmed by the server (ms since epoch). */
  fetchedAt?: number;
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
  const current = entries.get(key) ?? { hasData: false, fetching: false, stale: true, version: 0 };
  entries.set(key, { ...current, ...changes });
  notify();
};

/** Fetches a key (sharing any request already in flight) and stores the result. */
export function fetchQuery<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const existing = entries.get(key);
  if (existing?.promise) return existing.promise as Promise<T>;
  const startedIn = generation;
  const startedVersion = existing?.version ?? 0;
  const promise = fetcher().then(
    (data) => {
      if (startedIn === generation && entries.get(key)?.promise === promise) {
        // A write happened while this request was in flight: the response may predate it, so keep what the
        // cache holds and ask for a fresh copy instead of overwriting newer state.
        if ((entries.get(key)?.version ?? 0) !== startedVersion) update(key, { fetching: false, stale: true, promise: undefined });
        else update(key, { data, error: undefined, hasData: true, fetching: false, stale: false, fetchedAt: Date.now(), promise: undefined });
      }
      return data;
    },
    (error) => {
      if (startedIn === generation && entries.get(key)?.promise === promise) {
        if ((entries.get(key)?.version ?? 0) !== startedVersion) update(key, { fetching: false, stale: true, promise: undefined });
        else update(key, { error, fetching: false, stale: false, promise: undefined });
      }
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
      entries.set(key, { ...entry, stale: true, version: entry.version + 1 });
      changed = true;
    }
  }
  if (changed) notify();
}

/** Writes a value into the cache (optimistic updates and responses that already contain the new state). */
export function setQueryData<T>(key: string, updater: T | ((current: T | undefined) => T)) {
  const current = entries.get(key)?.data as T | undefined;
  const data = typeof updater === "function" ? (updater as (value: T | undefined) => T)(current) : updater;
  const version = (entries.get(key)?.version ?? 0) + 1;
  update(key, { data, hasData: true, error: undefined, version });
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

/** Cached reads older than this are refreshed in the background the next time a page asks for them. */
const REVALIDATE_AFTER_MS = 60_000;

const EMPTY: Entry = { hasData: false, fetching: false, stale: true, version: 0 };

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

  // When a component mounts for a key: retry it if it failed earlier, and refresh it quietly if the cached copy is
  // older than REVALIDATE_AFTER_MS (the cached data stays on screen meanwhile). Runs per mount, never per render,
  // so an endpoint that keeps failing cannot cause a request loop.
  useEffect(() => {
    if (!key) return;
    const current = entries.get(key);
    if (!current || current.fetching) return;
    const expired = current.fetchedAt !== undefined && Date.now() - current.fetchedAt > REVALIDATE_AFTER_MS;
    if (current.error || expired) fetchQuery(key, () => fetcherRef.current()).catch(() => undefined);
  }, [key]);

  const refetch = useCallback(async () => {
    if (!key) return undefined;
    const current = entries.get(key);
    // Bump the version so a response still in flight from before this call cannot overwrite the newer one.
    if (current) entries.set(key, { ...current, stale: true, version: current.version + 1, promise: undefined });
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
