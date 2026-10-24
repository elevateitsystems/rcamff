"use client";

import { useEffect } from "react";
import { useSettings } from "@/lib/store/settings";
import { useSessionUser } from "./SessionProvider";

/** Applies account-level display preferences to the document. */
export function PreferenceEffects() {
  const user = useSessionUser();
  const { reducedMotion } = useSettings(user.id);
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
    return () => {
      delete document.documentElement.dataset.reducedMotion;
    };
  }, [reducedMotion]);
  return null;
}
