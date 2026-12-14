"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => undefined;

/** True once the component is running in the browser (lets pages show loading vs. empty states). */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
