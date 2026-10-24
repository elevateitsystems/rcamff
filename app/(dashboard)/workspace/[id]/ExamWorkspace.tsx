"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlarmClock, ArrowLeft, ArrowRight, Coins, FileText, Layers, Lock, MicOff, Pencil, Timer } from "lucide-react";
import type { CaseItem } from "@/lib/demo-data";
import { examBlocker } from "@/lib/entitlements";
import { assessReport, countWords } from "@/lib/feedback/engine";
import { activeAttemptFor, attemptSecondsLeft, completeAttempt, readAttempt, updateAttempt, useEntitlements, type ExamAttempt } from "@/lib/store/account";
import { saveReport } from "@/lib/store/reports";
import type { SessionUser } from "@/lib/session";
import { ConfirmDialog, Dialog } from "@/app/components/ui/Dialog";
import { ExamStartDialog } from "@/app/components/ui/ExamStartDialog";
import { XrayViewer } from "@/app/components/ui/XrayViewer";
import { CaseContextCard, WorkspaceHeader, WorkspaceLink } from "./WorkspaceChrome";

const REPORT_LIMIT = 4000;
const IMPRESSION_LIMIT = 600;

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function ExamWorkspace({ caseData, user, attemptParam }: { caseData: CaseItem; user: SessionUser; attemptParam?: string }) {
  const entitlements = useEntitlements(user);
  const requested = attemptParam ? entitlements.account.attempts.find((attempt) => attempt.id === attemptParam && attempt.caseId === caseData.id) : undefined;
  const active = requested?.status === "active" ? requested : activeAttemptFor(entitlements.account, caseData.id);

  if (!active) return <ExamGate caseData={caseData} user={user} submittedReportId={requested?.reportId} />;
  // Keyed so a newly started attempt always gets fresh editor state.
  return <ExamAttemptView key={active.id} caseData={caseData} user={user} attempt={active} />;
}

/** Shown before an attempt starts. Viewing it never consumes a token. */
function ExamGate({ caseData, user, submittedReportId }: { caseData: CaseItem; user: SessionUser; submittedReportId?: string }) {
  const entitlements = useEntitlements(user);
  const [open, setOpen] = useState(false);
  const blocker = examBlocker(entitlements, caseData);
  return (
    <div className="wk-page wk-exam grid place-items-center">
      <div className="wk-card w-full max-w-xl">
        <div className="wk-card-title"><Timer size={26} /><div><h2>Examiner Mode · {caseData.code}</h2><p>{caseData.title}</p></div></div>
        {submittedReportId && <p className="wk-hint" style={{ marginTop: 12 }}>That attempt has already been submitted. <Link href={`/workspace/${caseData.id}/feedback?report=${submittedReportId}`} className="wk-inline-link">View its marking</Link></p>}
        <div className="wk-gate-grid">
          <div><Coins size={18} /><b>{entitlements.examiner.remaining}</b><span>Examiner attempts remaining</span></div>
          <div><AlarmClock size={18} /><b>{caseData.examMinutes} min</b><span>Countdown once you start</span></div>
        </div>
        <ul className="wk-gate-list">
          <li>One REPORT field and a separate CLINICAL IMPRESSION field.</li>
          <li>No coaching, hints, terminology help or Quick Glossary.</li>
          <li>Your attempt is saved as you type; the timer keeps running if you leave.</li>
          <li>Marking and the Gold Standard are shown only after you submit.</li>
        </ul>
        {blocker ? (
          <div className="wk-blocker" style={{ margin: "16px 0 0", padding: 0 }}><Lock size={16} /><span>{blocker}</span></div>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          {blocker ? <Link href={entitlements.fullLibrary || caseData.access === "free" ? "/profile?tab=billing" : "/pricing"} className="wk-submit" style={{ minWidth: 0 }}>{entitlements.fullLibrary || caseData.access === "free" ? "Top up attempts" : "View passes"}</Link>
            : <button type="button" onClick={() => setOpen(true)} className="wk-submit" style={{ minWidth: 0 }}>Start Examiner attempt <ArrowRight size={16} /></button>}
          <Link href={`/cases/${caseData.id}`} className="wk-prev"><ArrowLeft size={16} /> Back to case</Link>
        </div>
      </div>
      <ExamStartDialog open={open} onClose={() => setOpen(false)} caseItem={caseData} userId={user.id} remaining={entitlements.examiner.remaining} planAllowance={entitlements.examiner.planAllowance} />
    </div>
  );
}

function useSecondsLeft(attempt: Pick<ExamAttempt, "startedAt" | "durationSeconds">) {
  const [now, setNow] = useState(() => Date.now());
  const left = attemptSecondsLeft(attempt, now);
  useEffect(() => {
    if (left <= 0) return;
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [left]);
  return left;
}

function TimerRing({ left, total }: { left: number; total: number }) {
  const radius = 108;
  const circumference = 2 * Math.PI * radius;
  const warning = left <= 60;
  return (
    <div className={`wk-timer ${warning ? "is-warning" : ""}`} role="timer" aria-label={`${clock(left)} remaining`}>
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <circle cx="120" cy="120" r={radius} fill="none" stroke="var(--wk-line-soft)" strokeWidth="12" />
        <circle cx="120" cy="120" r={radius} fill="none" stroke={warning ? "#f87171" : "var(--wk-accent)"} strokeWidth="12" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - left / Math.max(total, 1))} style={{ transition: "stroke-dashoffset 1s linear" }} />
      </svg>
      <div className="wk-timer-face"><strong>{clock(left)}</strong><span>{left === 0 ? "time is up" : "remaining"}</span></div>
    </div>
  );
}

function ExamAttemptView({ caseData, user, attempt }: { caseData: CaseItem; user: SessionUser; attempt: ExamAttempt }) {
  const router = useRouter();
  const entitlements = useEntitlements(user);
  const [initial] = useState(() => readAttempt(user.id, attempt.id) ?? attempt);
  const [text, setText] = useState(initial.text);
  const [impression, setImpression] = useState(initial.impression);
  const [dirty, setDirty] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitted = useRef(false);
  const left = useSecondsLeft(attempt);
  const expired = left === 0;
  const words = countWords(`${text} ${impression}`);

  // Persist the in-progress attempt so a refresh or navigation never loses work.
  useEffect(() => {
    if (!dirty) return;
    const timeout = window.setTimeout(() => {
      if (submitted.current) return;
      updateAttempt(user.id, attempt.id, { text, impression });
      setDirty(false);
    }, 500);
    return () => window.clearTimeout(timeout);
  }, [attempt.id, dirty, impression, text, user.id]);

  const submit = (timedOut: boolean) => {
    if (submitted.current) return; // Prevent duplicate submission.
    submitted.current = true;
    setSubmitting(true);
    setDirty(false);
    const content = { mode: "exam" as const, text, impression };
    const feedback = assessReport(caseData, content);
    const record = saveReport(user.id, { caseId: caseData.id, caseCode: caseData.code, caseTitle: caseData.title, region: caseData.region, ...content, feedback, attemptId: attempt.id, startedAt: attempt.startedAt, timedOut });
    completeAttempt(user.id, attempt.id, record.id, timedOut);
    router.replace(`/workspace/${caseData.id}/feedback?report=${record.id}&submitted=1`);
  };

  const requestSubmit = () => {
    if (!text.trim() && !impression.trim()) return setError("Write your report and clinical impression before submitting for marking.");
    if (!impression.trim()) return setError("Add your clinical impression before submitting — it is marked separately.");
    setConfirmSubmit(true);
  };

  const edit = (setter: (value: string) => void, value: string) => {
    setter(value);
    setDirty(true);
    setError("");
  };

  return (
    <div className="wk-page wk-exam">
      <div className="wk-shell">
        <WorkspaceHeader
          caseData={caseData}
          mode="exam"
          extra={<><i /><span className={`wk-clock ${left <= 60 ? "is-warning" : ""}`} aria-hidden="true"><Timer size={14} /> {clock(left)}</span></>}
          actions={<><WorkspaceLink href="/profile?tab=billing">Attempts: {entitlements.examiner.remaining} left</WorkspaceLink><button type="button" className="wk-link" onClick={() => setConfirmLeave(true)}>Leave exam</button></>}
        />
        <CaseContextCard caseData={caseData} showTask={false} />

        <div className="wk-main">
          <section className="wk-card wk-viewer-card" aria-label="Radiographs">
            <div className="wk-head"><div className="wk-card-title"><Layers size={20} /><h2>{caseData.caseType === "single" ? "Image (single view)" : `Image series · ${caseData.views.length} views`}</h2></div></div>
            <div style={{ marginTop: 12 }}><XrayViewer caseItem={caseData} accent="#b57bff" priority /></div>
          </section>

          <section className="wk-card" aria-label="Examination report">
            <div className="wk-head"><div className="wk-card-title"><Pencil size={20} /><h2>Your Report</h2></div><span className="wk-badge">{words} words</span></div>
            <label htmlFor="exam-report" className="wk-field-label">REPORT</label>
            <textarea id="exam-report" value={text} maxLength={REPORT_LIMIT} readOnly={expired || submitting} onChange={(event) => edit(setText, event.target.value)} placeholder="Write your full radiographic report here…" className="wk-field wk-editor" />
            <span className="wk-count-line">{text.length} / {REPORT_LIMIT}</span>
            <label htmlFor="exam-impression" className="wk-field-label">CLINICAL IMPRESSION</label>
            <textarea id="exam-impression" value={impression} maxLength={IMPRESSION_LIMIT} readOnly={expired || submitting} onChange={(event) => edit(setImpression, event.target.value)} placeholder="Your conclusion…" rows={4} className="wk-field wk-impression" />
            <span className="wk-count-line">{impression.length} / {IMPRESSION_LIMIT}</span>
            {expired && <p role="alert" className="wk-error">Time is up. Your report is locked — submit it for marking.</p>}
            {error && <p role="alert" className="wk-error">{error}</p>}
            <div className="wk-foot"><span>Your attempt saves automatically on this device.</span><span>{text.length + impression.length} characters</span></div>
          </section>

          <aside className="wk-aside">
            <section className="wk-card">
              <div className="wk-card-title" style={{ alignItems: "flex-start" }}><Timer size={24} /><div><h2>Time Remaining</h2><p>{caseData.examMinutes}-minute demo timer for this case.</p></div></div>
              <TimerRing left={left} total={attempt.durationSeconds} />
              <div className="wk-divider" />
              <div className="wk-dictate is-disabled" aria-disabled="true">
                <span className="wk-dictate-icon"><MicOff size={24} /></span>
                <span><b>Voice dictation</b><span>Not available in Phase 1. Voice responses and OSCE/Viva questions arrive in a later phase.</span></span>
              </div>
            </section>
          </aside>
        </div>

        <section className="wk-card wk-bar">
          <div className="wk-bar-left">
            <span className="wk-bar-btn" style={{ cursor: "default" }}><FileText size={24} /><span><b>Attempt saved</b><small>Coaching, hints and glossary are disabled in Examiner Mode.</small></span></span>
          </div>
          <div className="wk-bar-right">
            <button type="button" onClick={() => setConfirmLeave(true)} className="wk-prev"><ArrowLeft size={18} /> Leave exam</button>
            <button type="button" onClick={expired ? () => submit(true) : requestSubmit} disabled={submitting} className="wk-submit">{submitting ? "Marking your report…" : "Submit Report for Marking"}<ArrowRight size={18} /></button>
          </div>
        </section>
      </div>

      <ConfirmDialog open={confirmSubmit && !expired} tone="exam" busy={submitting} title="Submit for marking?" confirmLabel="Submit for marking" onCancel={() => setConfirmSubmit(false)} onConfirm={() => submit(false)}
        description="Once submitted, your report is final and read-only. Marking, feedback and the Gold Standard appear after submission.">
        <p className="text-xs text-white/70">{clock(left)} remaining · {words} words.</p>
      </ConfirmDialog>
      <Dialog open={expired && !submitting} onClose={() => undefined} dismissible={false} tone="exam" title="Time is up"
        description="The demo timer for this attempt has ended. Your report is locked as written and will be marked as submitted at the time limit."
        footer={<button type="button" data-autofocus onClick={() => submit(true)} className="h-10 rounded-xl bg-[#b57bff] px-5 text-xs font-bold text-[#170633]">Submit for marking</button>}>
        <p className="text-xs text-white/70">{words} words written. Empty sections receive no marks.</p>
      </Dialog>
      <ConfirmDialog open={confirmLeave} tone="exam" title="Leave the exam?" confirmLabel="Leave exam" cancelLabel="Keep working" onCancel={() => setConfirmLeave(false)}
        onConfirm={() => { updateAttempt(user.id, attempt.id, { text, impression }); router.push(`/cases/${caseData.id}`); }}
        description="Your work is saved, but the timer keeps running. Resume from the case page or My Reports before time runs out — no additional attempt will be used." />
    </div>
  );
}
