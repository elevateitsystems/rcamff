"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Info, OctagonAlert, X } from "lucide-react";
import { TOAST_EVENT, type ToastItem, type ToastTone } from "@/lib/toast";

export { toast } from "@/lib/toast";

const MAX_VISIBLE = 4;
const DEFAULT_MS = 4800;

const icons = { success: CheckCircle2, info: Info, error: OctagonAlert };
const titles: Record<ToastTone, string> = { success: "Success", info: "Notice", error: "Something went wrong" };

function ToastCard({ item, onClose }: { item: ToastItem; onClose: (id: number) => void }) {
  const Icon = icons[item.tone];
  const total = item.duration ?? (item.tone === "error" ? 7000 : DEFAULT_MS);
  const [paused, setPaused] = useState(false);
  const remaining = useRef(total);
  const startedAt = useRef(0);

  useEffect(() => {
    if (paused) return;
    startedAt.current = Date.now();
    const timer = window.setTimeout(() => onClose(item.id), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(400, remaining.current - (Date.now() - startedAt.current));
    };
  }, [paused, item.id, onClose]);

  return (
    <div
      role={item.tone === "error" ? "alert" : "status"}
      className={`wxr-toast wxr-toast-${item.tone}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="wxr-toast-icon" aria-hidden="true"><Icon className="h-[18px] w-[18px]" strokeWidth={2.2} /></span>
      <div className="wxr-toast-body">
        <p className="wxr-toast-title">{item.title ?? titles[item.tone]}</p>
        <p className="wxr-toast-message">{item.message}</p>
      </div>
      <button type="button" aria-label="Dismiss notification" onClick={() => onClose(item.id)} className="wxr-toast-close"><X className="h-3.5 w-3.5" /></button>
      <span className="wxr-toast-progress" aria-hidden="true" style={{ animationDuration: `${total}ms`, animationPlayState: paused ? "paused" : "running" }} />
    </div>
  );
}

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);
  const close = useCallback((id: number) => setItems((current) => current.filter((entry) => entry.id !== id)), []);

  useEffect(() => {
    const onToast = (event: Event) => {
      const item = (event as CustomEvent<ToastItem>).detail;
      setItems((current) => {
        // Identical message already showing: replace it instead of stacking duplicates.
        const rest = current.filter((entry) => !(entry.message === item.message && entry.tone === item.tone));
        return [...rest.slice(-(MAX_VISIBLE - 1)), item];
      });
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, []);

  return (
    <div aria-live="polite" className="wxr-toaster">
      {items.map((item) => <ToastCard key={item.id} item={item} onClose={close} />)}
    </div>
  );
}
