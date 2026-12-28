"use client";

import { useSyncExternalStore } from "react";

// Counts in-flight backend mutations so the UI can show a global activity bar.
let active = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export function trackActivity<T>(work: Promise<T>): Promise<T> {
  active += 1;
  emit();
  return work.finally(() => {
    active -= 1;
    emit();
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useIsBusy() {
  return useSyncExternalStore(subscribe, () => active > 0, () => false);
}
