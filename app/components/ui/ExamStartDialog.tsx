"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock3, Coins, EyeOff, Timer } from "lucide-react";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { errorMessage } from "@/lib/api/errors";
import { startExamAttempt } from "@/lib/store/account";
import { ConfirmDialog } from "./Dialog";
import { toast } from "./Toast";

interface ExamStartDialogProps {
  open: boolean;
  onClose: () => void;
  caseItem: CaseItem;
  remaining: number;
}

/**
 * Explicit confirmation before an Examiner attempt. The token is deducted only when the student
 * confirms here; previewing cases or opening this dialog never consumes an attempt.
 */
export function ExamStartDialog({ open, onClose, caseItem, remaining }: ExamStartDialogProps) {
  const router = useRouter();
  const [acknowledged, setAcknowledged] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const starting = useRef(false);

  const close = () => {
    setAcknowledged(false);
    setError("");
    onClose();
  };

  const start = async () => {
    if (starting.current) return;
    starting.current = true;
    setBusy(true);
    setError("");
    try {
      // POST /me/exam-attempts is idempotent per case: an attempt in progress is resumed without a charge.
      const result = await startExamAttempt(caseItem.id);
      toast(result.charged ? "Your timer has started. Good luck!" : "Resuming your Examiner attempt in progress — no additional attempt was used.", result.charged ? "success" : "info", { title: result.charged ? "Examiner attempt started" : "Attempt resumed" });
      router.push(`/workspace/${caseItem.id}?mode=exam&attempt=${result.attempt.id}`);
    } catch (reason) {
      setError(errorMessage(reason, "We couldn't start the attempt. Please try again."));
      setBusy(false);
      starting.current = false;
    }
  };

  return (
    <ConfirmDialog
      open={open}
      tone="exam"
      busy={busy}
      confirmDisabled={!acknowledged || remaining <= 0}
      title="Start Examiner attempt?"
      description={`${caseItem.code} · ${caseItem.title}`}
      confirmLabel="Start attempt · use 1 token"
      onCancel={close}
      onConfirm={start}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-[#b57bff]/35 bg-[#b57bff]/10 p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#dcc2ff]"><Coins className="h-3.5 w-3.5" /> Examiner attempts</p>
          <p className="mt-1 text-lg font-bold text-white">{remaining} <span className="text-xs font-medium text-white/55">remaining</span></p>
          <p className="text-[11px] text-white/55">{Math.max(0, remaining - 1)} left after you start</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-background p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70"><Timer className="h-3.5 w-3.5" /> Time allowed</p>
          <p className="mt-1 text-lg font-bold text-white">{caseItem.examMinutes} <span className="text-xs font-medium text-white/55">minutes</span></p>
          <p className="text-[11px] text-white/55">Timer for this case</p>
        </div>
      </div>
      <ul className="mt-3 space-y-1.5 text-xs text-white/70">
        <li className="flex gap-2"><Clock3 className="h-4 w-4 shrink-0 text-[#cfa6ff]" />The countdown starts immediately and keeps running if you leave the page.</li>
        <li className="flex gap-2"><EyeOff className="h-4 w-4 shrink-0 text-[#cfa6ff]" />No coaching, hints or glossary. Marking appears only after you submit.</li>
      </ul>
      <label className="mt-4 flex items-start gap-2.5 rounded-lg border border-border-subtle bg-background p-3 text-xs text-white/80">
        <input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#b57bff]" />
        I understand that starting uses 1 Examiner attempt and cannot be undone.
      </label>
      {error && <p role="alert" className="mt-3 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">{error}</p>}
    </ConfirmDialog>
  );
}
