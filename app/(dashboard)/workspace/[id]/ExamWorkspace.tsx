"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlarmClock, ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Coins, CloudCheck, Layers, ListChecks, Lock, LogOut, MicOff, Pencil, ScanEye, ShieldCheck, Timer, UserRound } from "lucide-react";
import { caseTypeLabel, type CaseItem } from "@/lib/demo-data";
import { examBlocker } from "@/lib/entitlements";
import { assessReport, countWords } from "@/lib/feedback/engine";
import { activeAttemptFor, attemptSecondsLeft, completeAttempt, readAttempt, updateAttempt, useEntitlements, type ExamAttempt } from "@/lib/store/account";
import { saveReport } from "@/lib/store/reports";
import type { SessionUser } from "@/lib/session";
import { ConfirmDialog, Dialog } from "@/app/components/ui/Dialog";
import { ExamStartDialog } from "@/app/components/ui/ExamStartDialog";
import { XrayViewer } from "@/app/components/ui/XrayViewer";
import "./coach-workspace.css";
import "./exam-workspace.css";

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
            <div className="wkc-autosave"><span><CloudCheck size={15} /> Your attempt saves automatically on this device.</span><span>{text.length + impression.length} characters</span></div>
          </section>
        </div>

        <div className="wke-grid-b">
          <section className="wkc-card wkc-pad wke-timer-card" aria-label="Time remaining">
            <TimerRing left={left} total={attempt.durationSeconds} />
            <div className="wke-timer-info">
              <div className="wkc-ttl"><span className="wkc-tile"><Timer size={17} /></span><div><h2>Time Remaining</h2><p>{caseData.examMinutes}-minute demo timer for this case.</p></div></div>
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
