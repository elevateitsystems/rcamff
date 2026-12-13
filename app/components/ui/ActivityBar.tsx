"use client";

import { useEffect, useState } from "react";
import { useIsBusy } from "@/lib/api/activity";

/** Thin brand-coloured bar at the top of the page while a save/submit is in flight (shown after a short delay to avoid flicker). */
export function ActivityBar() {
  const busy = useIsBusy();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!busy) {
      const hide = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(hide);
    }
    const show = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(show);
  }, [busy]);
  return visible ? <div className="wxr-activity" role="progressbar" aria-label="Working" /> : null;
}
