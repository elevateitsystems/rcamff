"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

type Tone = "brand" | "coach" | "exam" | "danger";

const confirmTone: Record<Tone, string> = {
  brand: "bg-brand-500 text-background hover:brightness-110",
  coach: "bg-amber-400 text-[#1b1500] hover:brightness-110",
  exam: "bg-[#b57bff] text-[#170633] hover:brightness-110",
  danger: "bg-red-500 text-white hover:bg-red-400",
};

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: Tone;
  /** False for blocking states (e.g. exam timeout) that must be resolved with a footer action. */
  dismissible?: boolean;
}

/** Accessible modal dialog: Escape and backdrop close it, focus moves inside and is restored on close. */
export function Dialog({ open, onClose, title, description, children, footer, size = "sm", tone = "brand", dismissible = true }: DialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusable = panel?.querySelector<HTMLElement>("[data-autofocus], button:not([disabled]), input, textarea, select, a[href]");
    focusable?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
      if (event.key === "Tab" && panel) {
        const items = [...panel.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), textarea, select, a[href]")];
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  const width = size === "xl" ? "max-w-4xl" : size === "lg" ? "max-w-2xl" : size === "md" ? "max-w-lg" : "max-w-md";
  const border = tone === "exam" ? "border-[#b57bff]/60" : tone === "coach" ? "border-amber-400/60" : "border-border-subtle";

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(event) => { if (dismissible && event.target === event.currentTarget) onClose(); }}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className={`max-h-[92vh] w-full ${width} overflow-y-auto rounded-2xl border ${border} bg-surface text-white shadow-2xl`}>
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id={titleId} className="text-base font-bold">{title}</h2>
            {description && <div className="mt-1 text-xs leading-5 text-white/65">{description}</div>}
          </div>
          {dismissible && <button type="button" onClick={onClose} aria-label="Close dialog" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border-subtle text-white/60 transition hover:border-white/30 hover:text-white"><X className="h-4 w-4" /></button>}
        </div>
        {children && <div className="px-5 py-4 text-sm text-white/80">{children}</div>}
        {footer && <div className="flex flex-col-reverse gap-2 border-t border-border-subtle px-5 py-4 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: Tone;
  busy?: boolean;
  confirmDisabled?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, description, children, confirmLabel, cancelLabel = "Cancel", tone = "brand", busy, confirmDisabled, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={() => { if (!busy) onCancel(); }} title={title} description={description} tone={tone} size="md"
      footer={<>
        <button type="button" onClick={onCancel} disabled={busy} className="h-10 rounded-xl border border-border-subtle px-4 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:text-white disabled:opacity-50">{cancelLabel}</button>
        <button type="button" data-autofocus onClick={onConfirm} disabled={busy || confirmDisabled} className={`h-10 rounded-xl px-5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${confirmTone[tone]}`}>{busy ? "Working…" : confirmLabel}</button>
      </>}
    >{children}</Dialog>
  );
}
