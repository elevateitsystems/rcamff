"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, FileText, Lock, Pencil, Trash2 } from "lucide-react";
import type { CaseItem } from "@/lib/demo-data";
import { coachBlocker } from "@/lib/entitlements";
import { assessReport, countWords, reportDomains, type ReportDomain, type ReportSections } from "@/lib/feedback/engine";
import { useEntitlements } from "@/lib/store/account";
import { deleteDraft, latestDraftFor, readDrafts, saveDraft, saveReport, useReports } from "@/lib/store/reports";
import { useSettings } from "@/lib/store/settings";
import type { SessionUser } from "@/lib/session";
import { ConfirmDialog } from "@/app/components/ui/Dialog";
import { toast } from "@/app/components/ui/Toast";
import { XrayViewer } from "@/app/components/ui/XrayViewer";
import { CoachPanel, QuickGlossary } from "./CoachPanel";
import { CaseContextCard, WorkspaceHeader, WorkspaceLink } from "./WorkspaceChrome";

type SaveState = "idle" | "pending" | "saved";

interface CoachWorkspaceProps {
  caseData: CaseItem;
  user: SessionUser;
  draftParam?: string;
  fresh: boolean;
}

export function CoachWorkspace({ caseData, user, draftParam, fresh }: CoachWorkspaceProps) {
  const router = useRouter();
  const reports = useReports(user.id);
  const entitlements = useEntitlements(user);
  const settings = useSettings(user.id);

  // Resume the requested draft, else the latest draft for this case — unless a fresh attempt was requested.
  const [initial] = useState(() => {
    const drafts = readDrafts(user.id);
    const requested = draftParam ? drafts.find((draft) => draft.id === draftParam && draft.caseId === caseData.id) : null;
    return requested ?? (fresh ? null : latestDraftFor(drafts, caseData.id));
  });
  const [draftId, setDraftId] = useState<string | null>(initial?.id ?? null);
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

  const blocker = coachBlocker(entitlements, caseData, reports);
  const completed = reportDomains.filter((domain) => sections[domain.key]?.trim()).length;
  const words = useMemo(() => countWords(Object.values(sections).join(" ")), [sections]);
  const hasContent = completed > 0;

  // Autosave the draft shortly after typing stops.
  useEffect(() => {
    if (!dirty) return;
    const timeout = window.setTimeout(() => {
      if (submitted.current) return;
      setDraftId(saveDraft(user.id, { id: draftId, caseId: caseData.id, sections }));
      setSaveState("saved");
      setDirty(false);
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [caseData.id, dirty, draftId, sections, user.id]);

  const edit = (key: ReportDomain, value: string) => {
    setSections((current) => ({ ...current, [key]: value }));
    setSaveState("pending");
    setDirty(true);
    setError("");
  };

  const saveNow = () => {
    if (!hasContent && !draftId) {
      setError("Write at least one section before saving a draft.");
      return;
    }
    setDraftId(saveDraft(user.id, { id: draftId, caseId: caseData.id, sections }));
    setDirty(false);
    setSaveState("saved");
    toast("Draft saved. Resume it any time from My Reports.");
  };

  const clearReport = () => {
    setSections({});
    setDirty(false);
    if (draftId) deleteDraft(user.id, draftId);
    setDraftId(null);
    setSaveState("idle");
    setConfirmClear(false);
    toast("Report cleared and draft deleted.", "info");
  };

  const requestSubmit = () => {
    if (blocker) return setError(blocker);
    if (!hasContent) return setError("Complete at least one section before submitting for feedback.");
    setConfirmSubmit(true);
  };

  const submit = () => {
    if (submitted.current) return; // Prevent duplicate submission.
    submitted.current = true;
    setSubmitting(true);
    setDirty(false);
    const feedback = assessReport(caseData, { mode: "coach", sections });
    const record = saveReport(user.id, { caseId: caseData.id, caseCode: caseData.code, caseTitle: caseData.title, region: caseData.region, mode: "coach", sections, feedback, startedAt: initial?.createdAt });
    if (draftId) deleteDraft(user.id, draftId);
    router.replace(`/workspace/${caseData.id}/feedback?report=${record.id}&submitted=1`);
  };

  if (blocker && !hasContent) {
    return (
      <div className="wk-page wk-coach grid place-items-center">
        <div className="wk-card max-w-lg text-center">
          <Lock size={28} className="mx-auto" style={{ color: "var(--wk-accent)" }} />
          <h1 className="mt-3 text-xl font-bold">Coach Mode isn&apos;t available for this case</h1>
          <p className="wk-hint mt-2">{blocker}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2"><Link href="/pricing" className="wk-submit" style={{ minWidth: 0 }}>View passes</Link><Link href={`/cases/${caseData.id}`} className="wk-prev">Back to case</Link></div>
        </div>
      </div>
    );
  }

  return (
    <div className="wk-page wk-coach">
      <div className="wk-shell">
        <WorkspaceHeader caseData={caseData} mode="coach" actions={<><WorkspaceLink href={`/cases/${caseData.id}`}>Case Overview</WorkspaceLink><WorkspaceLink href="/my-reports">My Reports</WorkspaceLink></>} />
        {blocker && <p className="wk-card wk-blocker" role="status"><AlertTriangle size={18} /> <span>{blocker}</span> <Link href="/pricing" className="wk-link">View passes</Link></p>}
        <CaseContextCard caseData={caseData} />

        <div className="wk-main">
          <section className="wk-card wk-viewer-card" aria-label="Radiographs">
            <div className="wk-head"><div className="wk-card-title"><FileText size={20} /><h2>{caseData.caseType === "single" ? "Image (single view)" : `Image series · ${caseData.views.length} views`}</h2></div></div>
            <div style={{ marginTop: 12 }}><XrayViewer caseItem={caseData} accent="#f6c32b" priority /></div>
          </section>

          <section className="wk-card" aria-label="Structured report">
            <div className="wk-head">
              <div className="wk-card-title"><Pencil size={20} /><h2>Write Your Report</h2></div>
              <span className="wk-badge">{completed}/{reportDomains.length} sections</span>
            </div>
            <p className="wk-hint" style={{ marginTop: 8 }}>Report systematically using AABCS, then finish with your clinical impression. Selecting a section focuses the coach on it.</p>
            <div className="wk-progress" aria-hidden="true"><div style={{ width: `${(completed / reportDomains.length) * 100}%` }} /></div>
            <div className="wk-sections">
              {reportDomains.map((section) => (
                <div key={section.key} className={`wk-section ${activeDomain === section.key ? "is-active" : ""}`}>
                  <span className={`wk-letter ${section.tone}`}>{section.letter}</span>
                  <label htmlFor={`report-${section.key}`}>
                    <span className="wk-section-title">{section.title}</span><span className="wk-section-prompt">{section.prompt}</span>
                    <textarea id={`report-${section.key}`} value={sections[section.key] ?? ""} maxLength={section.limit} onFocus={() => setActiveDomain(section.key)} onChange={(event) => edit(section.key, event.target.value)} rows={3} placeholder={section.placeholder} className="wk-field" disabled={submitting} />
                    <span className="wk-count-line">{(sections[section.key] ?? "").length} / {section.limit}</span>
                  </label>
                </div>
              ))}
            </div>
            {error && <p role="alert" className="wk-error">{error}</p>}
            <div className="wk-foot"><span aria-live="polite">{saveState === "pending" ? "Saving draft…" : saveState === "saved" ? "Draft saved on this device" : "Drafts save automatically as you type"}</span><span>{words} words</span></div>
          </section>

          <aside className="wk-aside">
            <CoachPanel caseData={caseData} activeDomain={activeDomain} onSelectDomain={(domain) => { setActiveDomain(domain); document.getElementById(`report-${domain}`)?.focus({ preventScroll: true }); }} sections={sections} enabled={coachOn} onToggle={() => setCoachOn((value) => !value)} />
            <QuickGlossary />
          </aside>
        </div>

        <section className="wk-card wk-bar">
          <div className="wk-bar-left">
            <button type="button" onClick={saveNow} className="wk-bar-btn"><FileText size={24} /><span><b>Save Draft</b><small>Resume later from My Reports.</small></span></button>
            <span className="wk-bar-sep" />
            <button type="button" onClick={() => (hasContent || draftId ? setConfirmClear(true) : undefined)} disabled={!hasContent && !draftId} className="wk-bar-btn"><Trash2 size={24} /><span><b>Clear Report</b><small>Delete this draft and start again.</small></span></button>
          </div>
          <div className="wk-bar-right">
            <Link href={`/cases/${caseData.id}`} className="wk-prev"><ArrowLeft size={18} /> Case Overview</Link>
            <button type="button" onClick={requestSubmit} disabled={submitting || !!blocker} className="wk-submit">{submitting ? "Preparing feedback…" : "Submit Report for Feedback"}<ArrowRight size={18} /></button>
          </div>
        </section>
      </div>

      <ConfirmDialog open={confirmSubmit} tone="coach" busy={submitting} title="Submit report for feedback?" confirmLabel="Submit report" onCancel={() => setConfirmSubmit(false)} onConfirm={submit}
        description="Submitted reports are final and read-only. To improve on it, start a new attempt from the case — it will be saved as a separate report.">
        <p className="text-xs text-white/70">{completed} of {reportDomains.length} sections completed · {words} words.{completed < reportDomains.length && " Empty sections score zero."}</p>
        <p className="mt-2 text-[11px] text-white/50">Feedback is generated by deterministic demo marking — no AI model is used in this phase.</p>
      </ConfirmDialog>
      <ConfirmDialog open={confirmClear} tone="danger" title="Clear this report?" description="All sections will be emptied and the saved draft deleted. This can't be undone." confirmLabel="Clear report" onCancel={() => setConfirmClear(false)} onConfirm={clearReport} />
    </div>
  );
}
