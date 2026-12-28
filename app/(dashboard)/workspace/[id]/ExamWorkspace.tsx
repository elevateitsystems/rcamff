"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlarmClock, ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Coins, CloudCheck, Layers, ListChecks, Lock, LogOut, MicOff, Pencil, ScanEye, ShieldCheck, Timer, UserRound } from "lucide-react";
import { caseTypeLabel } from "@/lib/demo-data";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { examBlocker } from "@/lib/entitlements";
import { countWords } from "@/lib/feedback/engine";
import { errorMessage, isApiError } from "@/lib/api/errors";
import type { AttemptView } from "@/lib/api/types";
import { activeAttemptFor, attemptSecondsLeft, refreshEntitlements, saveAttempt, serverTime, submitAttempt, useAttemptQuery, useEntitlements } from "@/lib/store/account";
import type { SessionUser } from "@/lib/session";
import { ConfirmDialog, Dialog } from "@/app/components/ui/Dialog";
import { ExamStartDialog } from "@/app/components/ui/ExamStartDialog";
import { XrayViewer } from "@/app/components/ui/XrayViewer";
import "./coach-workspace.css";
import "./exam-workspace.css";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const REPORT_LIMIT = 4000;
const IMPRESSION_LIMIT = 600;

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const EXAM_RULES = [
  "One REPORT field and a separate CLINICAL IMPRESSION field.",
  "No coaching, hints, terminology help or Quick Glossary.",
  "Your attempt is saved as you type; the timer keeps running if you leave.",
  "Marking and the Gold Standard are shown only after you submit.",
];

export function ExamWorkspace({ caseData, user, attemptParam }: { caseData: CaseItem; user: SessionUser; attemptParam?: string }) {
  const entitlements = useEntitlements(user);
  // The attempt in the URL, else this case's attempt in progress (GET /me/exam-attempts auto-submits expired ones).
  const listed = activeAttemptFor(entitlements.account, caseData.id);
  const targetId = attemptParam ?? listed?.id ?? null;
  const attemptQuery = useAttemptQuery(entitlements.ready ? targetId : null);
  const attempt = attemptQuery.data?.attempt;

  if (!entitlements.ready || (targetId && attemptQuery.loading)) {
    return <div className="wk-page wk-exam grid place-items-center"><BrandLoader label="Loading Examiner Mode" /></div>;
  }
  const matches = attempt && attempt.caseId === caseData.id;
  if (!matches || attempt.status !== "active") return <ExamGate caseData={caseData} user={user} submittedReportId={matches ? attempt.reportId ?? undefined : undefined} />;
  // Keyed so a newly started attempt always gets fresh editor state.
  return <ExamAttemptView key={attempt.id} caseData={caseData} user={user} attempt={attempt} />;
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
      <ExamStartDialog open={open} onClose={() => setOpen(false)} caseItem={caseData} remaining={entitlements.examiner.remaining} />
    </div>
  );
}

/** Seconds left on the backend's clock (the timer keeps running if the student leaves). */
function useSecondsLeft(attempt: Pick<AttemptView, "startedAt" | "durationSeconds">) {
  const [now, setNow] = useState(() => serverTime());
  const left = attemptSecondsLeft(attempt, now);
  useEffect(() => {
    if (left <= 0) return;
    const interval = window.setInterval(() => setNow(serverTime()), 1000);
    return () => window.clearInterval(interval);
  }, [left]);
  return left;
}

function TimerRing({ left, total }: { left: number; total: number }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const warning = left <= 60;
  return (
    <div className={`wke-ring ${warning ? "is-warning" : ""}`} role="timer" aria-label={`${clock(left)} remaining`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="color-mix(in srgb, var(--wkc-acc) 16%, transparent)" strokeWidth="6" />
        <circle cx="50" cy="50" r={radius} fill="none" stroke={warning ? "#f87171" : "var(--wkc-acc)"} strokeWidth="6" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - left / Math.max(total, 1))} transform="rotate(-90 50 50)" style={{ transition: "stroke-dashoffset 1s linear" }} />
      </svg>
      <div><strong>{clock(left)}</strong><span>{left === 0 ? "time is up" : "remaining"}</span></div>
    </div>
  );
}

function ExamAttemptView({ caseData, user, attempt }: { caseData: CaseItem; user: SessionUser; attempt: AttemptView }) {
  const router = useRouter();
  const entitlements = useEntitlements(user);
  const [text, setText] = useState(attempt.text);
  const [impression, setImpression] = useState(attempt.impression);
  const [dirty, setDirty] = useState(false);
  const [saveState, setSaveState] = useState<"saved" | "saving" | "error">("saved");
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitted = useRef(false);
  // Autosaves run one at a time, in order, so a slow earlier request can never overwrite a newer one on the server.
  const saveChain = useRef<Promise<unknown>>(Promise.resolve());
  const left = useSecondsLeft(attempt);
  const expired = left === 0;
  const words = countWords(`${text} ${impression}`);

  // The backend auto-submits an attempt after its deadline (+10 s grace): open the marked report.
  const openSubmittedReport = async () => {
    submitted.current = true;
    setSubmitting(true);
    refreshEntitlements();
    try {
      const { report } = await submitAttempt(attempt.id, { text, impression, timedOut: true });
      router.replace(`/workspace/${caseData.id}/feedback?report=${report.id}&submitted=1`);
    } catch {
      router.replace("/my-reports");
    }
  };

  // Persist the in-progress attempt so a refresh or navigation never loses work.
  useEffect(() => {
    if (!dirty) return;
    const timeout = window.setTimeout(() => {
      if (submitted.current) return;
      setDirty(false);
      setSaveState("saving");
      saveChain.current = saveChain.current.catch(() => undefined).then(() => saveAttempt(attempt.id, text, impression)).then(() => setSaveState("saved"), (reason) => {
        // Already submitting (or submitted) here: nothing more to do.
        if (submitted.current) return;
        if (isApiError(reason, "ATTEMPT_EXPIRED", "ATTEMPT_NOT_ACTIVE")) return void openSubmittedReport();
        setSaveState("error");
      });
    }, 500);
    return () => window.clearTimeout(timeout);
    // openSubmittedReport only reads stable values
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt.id, dirty, impression, text]);

  const submit = async (timedOut: boolean) => {
    if (submitted.current) return; // Prevent duplicate submission.
    submitted.current = true;
    setSubmitting(true);
    setDirty(false);
    try {
      // Idempotent on the backend: a repeat returns the report already created for this attempt.
      const { report } = await submitAttempt(attempt.id, { text, impression, timedOut });
      router.replace(`/workspace/${caseData.id}/feedback?report=${report.id}&submitted=1`);
    } catch (reason) {
      submitted.current = false;
      setSubmitting(false);
      setConfirmSubmit(false);
      setError(errorMessage(reason, "Your report couldn't be submitted. Please try again."));
    }
  };

  const leave = async () => {
    setConfirmLeave(false);
    try {
      await saveChain.current.catch(() => undefined);
      await saveAttempt(attempt.id, text, impression);
    } catch {
      // The last autosave is kept; the attempt can be resumed from the case page.
    }
    router.push(`/cases/${caseData.id}`);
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

  const warning = left <= 60;
  const elapsed = Math.max(0, attempt.durationSeconds - left);

  return (
    <div className="wkc wkc-exam">
      <div className="wkc-shell">
        <header>
          <div className="wkc-top">
            <nav className="wkc-crumbs" aria-label="Breadcrumb"><Link href="/cases">Case Library</Link><ChevronRight size={13} /><span>{caseData.region}</span><ChevronRight size={13} /><span aria-current="page">{caseData.code}</span></nav>
            <div className="wkc-actions"><Link href="/profile?tab=billing" className="wkc-btn sm"><Coins size={14} /> Attempts: {entitlements.examiner.remaining} left</Link><button type="button" className="wkc-btn sm" onClick={() => setConfirmLeave(true)}><LogOut size={14} /> Leave exam</button></div>
          </div>
          <div className="wkc-meta">
            <span className="wkc-pill"><i />EXAMINER MODE</span>
            <span className="wkc-chip">Case ID <b>{caseData.code}</b></span>
            <span className="wkc-chip">{caseData.region}</span>
            <span className="wkc-chip">Difficulty: <b>{caseData.difficulty}</b></span>
            <span className="wkc-chip"><Layers size={13} /> {caseTypeLabel(caseData)}</span>
            <span className={`wkc-chip wke-clock ${warning ? "is-warning" : ""}`} aria-hidden="true"><Timer size={13} /> <b>{clock(left)}</b></span>
          </div>
          <h1 className="wkc-title">{caseData.title}</h1>
          <p className="wkc-sub">Exam conditions: no prompts, hints or glossary. Write your report and clinical impression independently before the timer ends.</p>
        </header>

        <section className="wkc-card wke-ctx" aria-label="Case brief">
          <div><span className="wkc-tile"><UserRound size={17} /></span><div><span className="wke-eyebrow">Presenting Question</span><p>{caseData.presentingQuestion}</p></div></div>
          <div><span className="wkc-tile"><BookOpen size={17} /></span><div><span className="wke-eyebrow">Patient History</span><p>{caseData.patient.clinicalHistory}</p><small>{caseData.examination} · Referral: {caseData.patient.indication}</small></div></div>
        </section>

        <div className="wke-grid-a">
          <section className="wkc-card wkc-pad" aria-label="Radiographs">
            <div className="wkc-head"><div className="wkc-ttl"><span className="wkc-tile"><ScanEye size={17} /></span><div><h2>{caseData.caseType === "single" ? "Image (single view)" : `Image series · ${caseData.views.length} views`}</h2><p>Click the image to open the full-screen viewer</p></div></div></div>
            <div style={{ marginTop: 16 }}><XrayViewer caseItem={caseData} accent="#b58cff" stageClassName="h-[300px] sm:h-[400px] lg:h-[480px]" priority /></div>
          </section>

          <section className="wkc-card wkc-pad" aria-label="Examination report">
            <div className="wkc-head"><div className="wkc-ttl"><span className="wkc-tile"><Pencil size={17} /></span><div><h2>Your Report</h2><p>Write independently — marking appears after you submit.</p></div></div><span className="wkc-step-of">{words} words</span></div>
            <label htmlFor="exam-report" className="wke-label">REPORT</label>
            <textarea id="exam-report" value={text} maxLength={REPORT_LIMIT} readOnly={expired || submitting} onChange={(event) => edit(setText, event.target.value)} placeholder="Write your full radiographic report here…" className="wkc-field wke-editor" />
            <div className="wke-count"><span className="wkc-count">{text.length} / {REPORT_LIMIT}</span></div>
            <label htmlFor="exam-impression" className="wke-label">CLINICAL IMPRESSION</label>
            <textarea id="exam-impression" value={impression} maxLength={IMPRESSION_LIMIT} readOnly={expired || submitting} onChange={(event) => edit(setImpression, event.target.value)} placeholder="Your conclusion…" rows={4} className="wkc-field wke-impression" />
            <div className="wke-count"><span className="wkc-count">{impression.length} / {IMPRESSION_LIMIT}</span></div>
            {expired && <p role="alert" className="wkc-error">Time is up. Your report is locked — submit it for marking.</p>}
            {error && <p role="alert" className="wkc-error">{error}</p>}
            <div className="wkc-autosave"><span aria-live="polite"><CloudCheck size={15} /> {saveState === "saving" ? "Saving your attempt…" : saveState === "error" ? "Not saved — check your connection" : "Your attempt saves automatically."}</span><span>{text.length + impression.length} characters</span></div>
          </section>
        </div>

        <div className="wke-grid-b">
          <section className="wkc-card wkc-pad wke-timer-card" aria-label="Time remaining">
            <TimerRing left={left} total={attempt.durationSeconds} />
            <div className="wke-timer-info">
              <div className="wkc-ttl"><span className="wkc-tile"><Timer size={17} /></span><div><h2>Time Remaining</h2><p>{caseData.examMinutes}-minute timer for this case.</p></div></div>
              <div className="wke-stats">
                <div><span>Time allowed</span><b>{caseData.examMinutes} min</b></div>
                <div><span>Elapsed</span><b>{clock(elapsed)}</b></div>
                <div><span>Attempts left</span><b>{entitlements.examiner.remaining}</b></div>
              </div>
              <div className="wke-bar" aria-hidden="true"><i className={warning ? "is-warning" : ""} style={{ width: `${Math.min(100, (left / Math.max(attempt.durationSeconds, 1)) * 100)}%` }} /></div>
            </div>
          </section>

          <section className="wkc-card wkc-pad" aria-label="Exam conditions">
            <div className="wkc-head"><div className="wkc-ttl"><span className="wkc-tile"><ListChecks size={17} /></span><div><h2>Exam conditions</h2><p>What applies during this attempt</p></div></div></div>
            <ul className="wke-rules">{EXAM_RULES.map((rule) => <li key={rule}><Check size={15} /><span>{rule}</span></li>)}</ul>
            <div className="wke-dictate" aria-disabled="true">
              <span className="wkc-tile neutral wke-mic"><MicOff size={18} /></span>
              <div><b>Voice dictation</b><p>Not available in Phase 1. Voice responses and OSCE/Viva questions arrive in a later phase.</p></div>
            </div>
          </section>
        </div>

        <section className="wkc-card wkc-bar">
          <div className="wkc-bar-btn" style={{ cursor: "default" }}><span className="wkc-tile"><ShieldCheck size={17} /></span><span><b>Attempt saved</b><small>Coaching, hints and glossary are disabled in Examiner Mode.</small></span></div>
          <div className="wkc-bar-right">
            <button type="button" onClick={() => setConfirmLeave(true)} className="wkc-btn lg"><ArrowLeft size={16} /> Leave exam</button>
            <button type="button" onClick={expired ? () => submit(true) : requestSubmit} disabled={submitting} className="wkc-btn lg primary">{submitting ? "Marking your report…" : "Submit Report for Marking"}<ArrowRight size={16} /></button>
          </div>
        </section>
      </div>

      <ConfirmDialog open={confirmSubmit && !expired} tone="exam" busy={submitting} title="Submit for marking?" confirmLabel="Submit for marking" onCancel={() => setConfirmSubmit(false)} onConfirm={() => submit(false)}
        description="Once submitted, your report is final and read-only. Marking, feedback and the Gold Standard appear after submission.">
        <p className="text-xs text-white/70">{clock(left)} remaining · {words} words.</p>
        {submitting && <p role="status" className="mt-3 text-xs font-semibold text-brand-300">Marking your report. This usually takes 10–20 seconds and can take over a minute. Please keep this page open.</p>}
      </ConfirmDialog>
      {/* Stays open while marking, including when the time runs out during a submit, so the wait is always explained. */}
      <Dialog open={expired} onClose={() => undefined} dismissible={false} tone="exam" title="Time is up"
        description="The timer for this attempt has ended. Your report is locked as written and will be marked as submitted at the time limit."
        footer={<button type="button" data-autofocus onClick={() => submit(true)} disabled={submitting} className="h-10 rounded-xl bg-[#b57bff] px-5 text-xs font-bold text-[#170633] disabled:cursor-not-allowed disabled:opacity-50">{submitting ? "Working…" : "Submit for marking"}</button>}>
        <p className="text-xs text-white/70">{words} words written. Empty sections receive no marks.</p>
        {error && !submitting && <p role="alert" className="mt-3 text-xs font-semibold text-red-300">{error}</p>}
        {submitting && <p role="status" className="mt-3 text-xs font-semibold text-brand-300">Marking your report. This usually takes 10–20 seconds and can take over a minute. Please keep this page open.</p>}
      </Dialog>
      <ConfirmDialog open={confirmLeave} tone="exam" title="Leave the exam?" confirmLabel="Leave exam" cancelLabel="Keep working" onCancel={() => setConfirmLeave(false)}
        onConfirm={leave}
        description="Your work is saved, but the timer keeps running. Resume from the case page or My Reports before time runs out — no additional attempt will be used." />
    </div>
  );
}
