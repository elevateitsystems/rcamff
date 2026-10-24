"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";

type ToastTone = "success" | "info" | "error";
interface ToastItem { id: number; message: string; tone: ToastTone }

const EVENT = "wxr-toast";
let nextId = 1;

/** Shows a short notification. Safe to call from any client event handler. */
export function toast(message: string, tone: ToastTone = "success") {
  window.dispatchEvent(new CustomEvent<ToastItem>(EVENT, { detail: { id: nextId++, message, tone } }));
}

const icons = { success: CheckCircle2, info: Info, error: TriangleAlert };
const tones = { success: "border-brand-400/50 text-brand-300", info: "border-sky-400/40 text-sky-300", error: "border-red-400/50 text-red-300" };

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const onToast = (event: Event) => {
      const item = (event as CustomEvent<ToastItem>).detail;
      setItems((current) => [...current.slice(-2), item]);
      window.setTimeout(() => setItems((current) => current.filter((entry) => entry.id !== item.id)), 4500);
    };
    window.addEventListener(EVENT, onToast);
    return () => window.removeEventListener(EVENT, onToast);
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[90] flex w-[min(92vw,360px)] flex-col gap-2">
      {items.map((item) => {
        const Icon = icons[item.tone];
        return (
          <div key={item.id} role="status" className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-surface px-4 py-3 text-xs text-white shadow-2xl ${tones[item.tone]}`}>
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <p className="flex-1 leading-5 text-white/90">{item.message}</p>
            <button type="button" aria-label="Dismiss notification" onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))} className="text-white/45 hover:text-white"><X className="h-3.5 w-3.5" /></button>
          </div>
        );
      })}
    </div>
  );
}
