"use client";

import Link from "next/link";
import { useState } from "react";
import { FlaskConical, RotateCcw } from "lucide-react";
import { clearKeys } from "@/lib/store/local";
import { userPrefix } from "@/lib/store/reports";
import { ConfirmDialog } from "./Dialog";
import { toast } from "./Toast";

/** Small inline label for simulated or sample content. */
export function DemoBadge({ children = "Demo", className = "" }: { children?: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-1 rounded-full border border-sky-400/35 bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold text-sky-200 ${className}`}><FlaskConical className="h-3 w-3" />{children}</span>;
}

/** Banner shown wherever sample history is being displayed. */
export function SampleDataNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-2 rounded-lg border border-sky-400/25 bg-sky-400/[0.06] px-3 py-2 text-[11px] leading-5 text-sky-100/85 ${className}`}>
      <FlaskConical className="h-3.5 w-3.5 shrink-0 text-sky-300" />
      <span>Includes sample demo data for this demo account. New attempts you submit are added alongside it.</span>
      <Link href="/profile?tab=overview#demo-data" className="font-semibold text-sky-200 underline-offset-2 hover:underline">Reset demo data</Link>
    </p>
  );
}

/** Clears this browser's demo state for the user (reports, drafts, tokens, saved content, preferences). */
export function ResetDemoDataButton({ userId, className = "" }: { userId: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`inline-flex h-10 items-center gap-2 rounded-xl border border-border-subtle px-4 text-xs font-semibold text-white/80 transition hover:border-red-400/60 hover:text-red-300 ${className}`}><RotateCcw className="h-4 w-4" /> Reset demo data</button>
      <ConfirmDialog
        open={open}
        tone="danger"
        title="Reset demo data?"
        description="This clears your reports, drafts, Examiner attempts, demo purchases, saved content and preferences in this browser. Demo accounts return to their sample history."
        confirmLabel="Reset demo data"
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          clearKeys([userPrefix(userId)]);
          setOpen(false);
          toast("Demo data reset.");
        }}
      />
    </>
  );
}
