"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, ClipboardList, CloudCheck, FileText, Layers, Lock, NotebookPen, Pencil, Save, ScanEye, Trash2, UserRound } from "lucide-react";
import { caseTypeLabel } from "@/lib/demo-data";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { coachBlocker } from "@/lib/entitlements";
import { useSections } from "@/lib/store/regions";
import { countWords, type ReportDomain, type ReportSections } from "@/lib/feedback/engine";
import { newIdempotencyKey } from "@/lib/api/client";
import { errorMessage } from "@/lib/api/errors";
import { practiceApi } from "@/lib/api/services";
import { useEntitlements } from "@/lib/store/account";
import { deleteDraft, latestDraftFor, reportSubmitted, saveDraft, useDraftsQuery, useReports, useReportsQuery, type DraftRecord } from "@/lib/store/reports";
import { useSettings, useSettingsQuery } from "@/lib/store/settings";
import type { SessionUser } from "@/lib/session";
import { ConfirmDialog } from "@/app/components/ui/Dialog";
import { toast } from "@/app/components/ui/Toast";
import { XrayViewer } from "@/app/components/ui/XrayViewer";
import { CoachDock } from "./CoachPanel";
import "./coach-workspace.css";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

type SaveState = "idle" | "pending" | "saved" | "error";

interface CoachWorkspaceProps {
  caseData: CaseItem;
  user: SessionUser;
  draftParam?: string;
  fresh: boolean;
}

/** Waits for drafts, reports, access and settings so the right draft opens and blockers are accurate. */
export function CoachWorkspace(props: CoachWorkspaceProps) {
  const drafts = useDraftsQuery();
  const reports = useReportsQuery();
  const settings = useSettingsQuery();
  const entitlements = useEntitlements(props.user);
  const failed = (drafts.error && !drafts.data) || (reports.error && !reports.data);
  if (failed) {
    return (
      <div className="wkc wkc-center">
        <div className="wkc-card wkc-pad max-w-lg text-center">
          <h1 className="text-xl font-bold">We couldn&apos;t open Coach Mode</h1>
          <p className="wkc-sub">{errorMessage(drafts.error ?? reports.error, "Please check your connection and try again.")}</p>
          <div className="mt-5 flex justify-center"><button type="button" onClick={() => { drafts.refetch(); reports.refetch(); }} className="wkc-btn teal">Try again</button></div>
        </div>
      </div>
    );
  }
  if (!drafts.data || !reports.data || !entitlements.ready || (!settings.data && !settings.error)) {
    return <div className="wkc wkc-center"><BrandLoader label="Loading your workspace" /></div>;
  }
  // Resume the requested draft, else the latest draft for this case — unless a fresh attempt was requested.
  const requested = props.draftParam ? drafts.data.find((draft) => draft.id === props.draftParam && draft.caseId === props.caseData.id) : null;
  const initial = requested ?? (props.fresh ? null : latestDraftFor(drafts.data, props.caseData.id));
  return <CoachEditor {...props} initial={initial} />;
}

function CoachEditor({ caseData, user, initial }: CoachWorkspaceProps & { initial: DraftRecord | null }) {
  const router = useRouter();
  const reports = useReports(user.id);
  const entitlements = useEntitlements(user);
  const settings = useSettings(user.id);
  const [draftId, setDraftId] = useState<string | null>(initial?.id ?? null);
  const draftIdRef = useRef<string | null>(initial?.id ?? null);
  // Saves run one after another so the first autosave's draft id is used by the next one.
  const saveChain = useRef<Promise<unknown>>(Promise.resolve());
  const submitKey = useRef(newIdempotencyKey());
  const edits = useRef(0);
  const [sections, setSections] = useState<ReportSections>(initial?.sections ?? {});
  const [saveState, setSaveState] = useState<SaveState>(initial ? "saved" : "idle");
  const [dirty, setDirty] = useState(false);
  const [activeDomain, setActiveDomain] = useState<ReportDomain>("adequacy");
  const [coachOn, setCoachOn] = useState(settings.coachGuidance);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitted = useRef(false);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const blocker = coachBlocker(entitlements, caseData, reports);
  const sectionList = useSections(caseData);
  const completed = sectionList.filter((domain) => sections[domain.key]?.trim()).length;
  const words = useMemo(() => countWords(Object.values(sections).join(" ")), [sections]);
  const hasContent = completed > 0;

  const persist = (content: ReportSections) => {
    const run = saveChain.current.catch(() => undefined).then(async () => {
      if (submitted.current) return;
      const saved = await saveDraft({ id: draftIdRef.current, caseId: caseData.id, sections: content });
      draftIdRef.current = saved.id;
      setDraftId(saved.id);
    });
    saveChain.current = run;
    return run;
  };

  // Autosave the draft shortly after typing stops.
  useEffect(() => {
    if (!dirty) return;
    const timeout = window.setTimeout(() => {
      if (submitted.current) return;
      setDirty(false);
      const version = edits.current;
      persist(sections).then(() => {
        // Only show "saved" if nothing was typed while this save was in flight.
        if (edits.current === version) setSaveState("saved");
      }, (reason) => {
        setSaveState("error");
        setError(errorMessage(reason, "Your draft couldn't be saved. Check your connection — we'll try again when you keep typing."));
      });
    }, 700);
    return () => window.clearTimeout(timeout);
    // persist only reads refs and stable values
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseData.id, dirty, sections]);

  const domainIndex = sectionList.findIndex((domain) => domain.key === activeDomain);
  const current = sectionList[domainIndex];
  const previous = sectionList[domainIndex - 1];
  const next = sectionList[domainIndex + 1];

  // Moves the report editor and the coach to another AABCS section.
  const selectDomain = (domain: ReportDomain) => {
    setActiveDomain(domain);
    window.requestAnimationFrame(() => editorRef.current?.focus({ preventScroll: true }));
  };

  const edit = (key: ReportDomain, value: string) => {
    edits.current += 1;
    setSections((current) => ({ ...current, [key]: value }));
    setSaveState("pending");
    setDirty(true);
    setError("");
  };

  const saveNow = async () => {
    if (!hasContent && !draftId) {
      setError("Write at least one section before saving a draft.");
      return;
    }
    setDirty(false);
    setSaveState("pending");
    try {
      await persist(sections);
      setSaveState("saved");
      toast("Draft saved. Resume it any time from My Reports.");
    } catch (reason) {
      setSaveState("error");
      setError(errorMessage(reason, "Your draft couldn't be saved. Please try again."));
    }
  };

  const clearReport = async () => {
    setConfirmClear(false);
    setDirty(false);
    await saveChain.current.catch(() => undefined);
    const id = draftIdRef.current;
    try {
      if (id) await deleteDraft(id);
      draftIdRef.current = null;
      setDraftId(null);
      setSections({});
      setSaveState("idle");
    } catch {
      // The failure is reported by the shared notification layer.
    }
  };

  const requestSubmit = () => {
    if (blocker) return setError(blocker);
    if (!hasContent) return setError("Complete at least one section before submitting for feedback.");
    setConfirmSubmit(true);
  };

  const submit = async () => {
    if (submitted.current) return; // Prevent duplicate submission.
    submitted.current = true;
    setSubmitting(true);
    setDirty(false);
    try {
      // Let any autosave in flight finish so its draft is the one the backend deletes on submit.
      await saveChain.current.catch(() => undefined);
      // Marked on the server; the same idempotency key makes a retry return the same report.
      const report = await practiceApi.submitCoachReport({ caseId: caseData.id, draftId: draftIdRef.current ?? undefined, sections }, submitKey.current);
      reportSubmitted(report);
      router.replace(`/workspace/${caseData.id}/feedback?report=${report.id}&submitted=1`);
    } catch (reason) {
      submitted.current = false;
      setSubmitting(false);
      setConfirmSubmit(false);
      setError(errorMessage(reason, "Your report couldn't be submitted. Please try again."));
    }
  };

  if (blocker && !hasContent) {
    return (
      <div className="wkc wkc-center">
        <div className="wkc-card wkc-pad max-w-lg text-center">
          <Lock size={28} className="mx-auto" style={{ color: "var(--wkc-acc)" }} />
          <h1 className="mt-3 text-xl font-bold">Coach Mode isn&apos;t available for this case</h1>
          <p className="wkc-sub">{blocker}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2"><Link href="/pricing" className="wkc-btn teal">View passes</Link><Link href={`/cases/${caseData.id}`} className="wkc-btn">Back to case</Link></div>
        </div>
      </div>
    );
  }

  return (
    <div className="wkc">
      <div className="wkc-shell">
        <header>
          <div className="wkc-top">
            <nav className="wkc-crumbs" aria-label="Breadcrumb"><Link href="/cases">Case Library</Link><ChevronRight size={13} /><span>{caseData.region}</span><ChevronRight size={13} /><span aria-current="page">{caseData.code}</span></nav>
            <div className="wkc-actions"><Link href={`/cases/${caseData.id}`} className="wkc-btn sm"><FileText size={14} /> Case Overview</Link><Link href="/my-reports" className="wkc-btn sm"><NotebookPen size={14} /> My Reports</Link></div>
          </div>
          <div className="wkc-meta">
            <span className="wkc-pill"><i />COACH MODE</span>
            <span className="wkc-chip">Case ID <b>{caseData.code}</b></span>
            <span className="wkc-chip">{caseData.region}</span>
            <span className="wkc-chip">Difficulty: <b>{caseData.difficulty}</b></span>
            <span className="wkc-chip"><Layers size={13} /> {caseTypeLabel(caseData)}</span>
          </div>
          <h1 className="wkc-title">{caseData.title}</h1>
          <p className="wkc-sub">Work through each AABCS section. The coach asks guiding questions and gives hints — it won&apos;t write your report or reveal the diagnosis.</p>
        </header>
        {blocker && <p className="wkc-card wkc-blocker" role="status"><AlertTriangle size={18} /> <span>{blocker}</span> <Link href="/pricing">View passes</Link></p>}

        <section className="wkc-card wkc-brief wkc-brief-row" aria-label="Case brief">
          <div><span className="wkc-eyebrow"><UserRound size={13} /> Presenting Question</span><p>{caseData.presentingQuestion}</p></div>
          <div><span className="wkc-eyebrow"><BookOpen size={13} /> Patient History</span><p>{caseData.patient.clinicalHistory}</p><small>{caseData.examination} · Referral: {caseData.patient.indication}</small></div>
          <div><span className="wkc-eyebrow"><ClipboardList size={13} /> Reporting Task</span><p>{caseData.reportingTask}</p></div>
        </section>

        <div className="wkc-focus">
          <div className="wkc-col wkc-viewer-col">
            <section className="wkc-card wkc-pad" aria-label="Radiographs">
              <div className="wkc-head"><div className="wkc-ttl"><span className="wkc-tile"><ScanEye size={17} /></span><div><h2>{caseData.caseType === "single" ? "Image (single view)" : `Image series · ${caseData.views.length} views`}</h2><p>Click the image to open the full-screen viewer</p></div></div></div>
              <div style={{ marginTop: 16 }}><XrayViewer caseItem={caseData} accent="#fcbb00" stageClassName="h-[320px] sm:h-[440px] lg:h-[520px]" priority /></div>
            </section>
          </div>

          <div className="wkc-col">
            <section className="wkc-card wkc-pad" aria-label="Structured report">
              <div className="wkc-head">
                <div className="wkc-ttl"><span className="wkc-tile"><Pencil size={17} /></span><div><h2>Write Your Report</h2><p>Report systematically using AABCS, then finish with your clinical impression.</p></div></div>
                <span className="wkc-step-of">Section {domainIndex + 1} of {sectionList.length}</span>
              </div>

              <ol className="wkc-stepper" aria-label="Report sections">
                {sectionList.map((domain, index) => {
                  const done = !!sections[domain.key]?.trim() && domain.key !== activeDomain;
                  const on = domain.key === activeDomain;
                  const written = !!sections[domain.key]?.trim();
                  return (
                    <li key={domain.key} className={index > 0 && !!sections[sectionList[index - 1].key]?.trim() ? "linked" : ""}>
                      <button type="button" onClick={() => selectDomain(domain.key)} aria-current={on ? "step" : undefined} className={`wkc-step ${on ? "on" : ""} ${done ? "done" : ""}`}>
                        <span className={`wkc-letter ${on ? "on" : done ? "done" : ""} ${domain.key === "impression" ? "ci" : ""}`}>{done ? <Check size={14} /> : domain.letter}</span>
                        <b>{domain.title}</b>
                        <small>{on ? "Writing" : written ? "Done" : "To do"}</small>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="wkc-editor">
                <div className="wkc-ed-head">
                  <span className={`wkc-letter on ${current.key === "impression" ? "ci" : ""}`}>{current.letter}</span>
                  <div><h3>{current.title}</h3><p>{current.prompt}</p></div>
                </div>
                <label htmlFor="report-section" className="sr-only">{current.title}</label>
                <textarea id="report-section" ref={editorRef} value={sections[current.key] ?? ""} maxLength={current.limit} onChange={(event) => edit(current.key, event.target.value)} rows={7} placeholder={current.placeholder} className="wkc-field" disabled={submitting} />
                {error && <p role="alert" className="wkc-error">{error}</p>}
                <div className="wkc-ed-foot">
                  <span className="wkc-count">{(sections[current.key] ?? "").length} / {current.limit}</span>
                  <div className="flex gap-2">
                    {previous && <button type="button" onClick={() => selectDomain(previous.key)} className="wkc-btn sm"><ArrowLeft size={14} /> {previous.title}</button>}
                    {next && <button type="button" onClick={() => selectDomain(next.key)} className="wkc-btn sm soft">Next: {next.title} <ArrowRight size={14} /></button>}
                  </div>
                </div>
              </div>

              <div className="wkc-autosave">
                <span aria-live="polite"><CloudCheck size={15} /> {saveState === "pending" ? "Saving draft…" : saveState === "saved" ? "Draft saved" : saveState === "error" ? "Draft not saved" : "Drafts save automatically as you type"}</span>
                <span>{completed} of {sectionList.length} sections complete · {words} words</span>
              </div>
            </section>

            <CoachDock caseData={caseData} activeDomain={activeDomain} sections={sections} enabled={coachOn} onToggle={() => setCoachOn((value) => !value)} />
          </div>
        </div>

        <section className="wkc-card wkc-bar">
          <div className="wkc-bar-left">
            <button type="button" onClick={saveNow} className="wkc-bar-btn"><span className="wkc-tile neutral"><Save size={17} /></span><span><b>Save Draft</b><small>Resume later from My Reports.</small></span></button>
            <span className="wkc-bar-sep" />
            <button type="button" onClick={() => (hasContent || draftId ? setConfirmClear(true) : undefined)} disabled={!hasContent && !draftId} className="wkc-bar-btn"><span className="wkc-tile neutral"><Trash2 size={17} /></span><span><b>Clear Report</b><small>Delete this draft and start again.</small></span></button>
          </div>
          <div className="wkc-bar-right">
            <Link href={`/cases/${caseData.id}`} className="wkc-btn lg"><ArrowLeft size={16} /> Case Overview</Link>
            <button type="button" onClick={requestSubmit} disabled={submitting || !!blocker} className="wkc-btn lg teal">{submitting ? "Preparing feedback…" : "Submit Report for Feedback"}<ArrowRight size={16} /></button>
          </div>
        </section>
      </div>

      <ConfirmDialog open={confirmSubmit} tone="coach" busy={submitting} title="Submit report for feedback?" confirmLabel="Submit report" onCancel={() => setConfirmSubmit(false)} onConfirm={submit}
        description="Submitted reports are final and read-only. To improve on it, start a new attempt from the case — it will be saved as a separate report.">
        <p className="text-xs text-white/70">{completed} of {sectionList.length} sections completed · {words} words.{completed < sectionList.length && " Empty sections score zero."}</p>
        <p className="mt-2 text-[11px] text-white/50">Your report is marked against this case&apos;s rubric as soon as you submit.</p>
        {submitting && <p role="status" className="mt-3 text-xs font-semibold text-brand-300">Marking your report. This usually takes 10–20 seconds and can take over a minute. Please keep this page open.</p>}
      </ConfirmDialog>
      <ConfirmDialog open={confirmClear} tone="danger" title="Clear this report?" description="All sections will be emptied and the saved draft deleted. This can't be undone." confirmLabel="Clear report" onCancel={() => setConfirmClear(false)} onConfirm={clearReport} />
    </div>
  );
}
