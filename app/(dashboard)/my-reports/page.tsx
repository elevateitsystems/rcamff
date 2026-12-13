"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Award, Eye, FilePlus2, FileText, PencilLine, Plus, RotateCcw, Timer, Trash2 } from "lucide-react";
import { bodyRegions, type BodyRegion } from "@/lib/demo-data";
import { reportDomains, type ReportMode } from "@/lib/feedback/engine";
import { formatDate, formatDateTime, scoreTone } from "@/lib/progress";
import { attemptSecondsLeft, useEntitlements } from "@/lib/store/account";
import { usePublished } from "@/lib/store/content";
import { deleteDraft, useDrafts, useDraftsQuery, useReports, useReportsQuery } from "@/lib/store/reports";
import { useSessionUser } from "@/app/components/SessionProvider";
import { ConfirmDialog } from "@/app/components/ui/Dialog";
import { Chip, EmptyState, PageHeader, buttonStyles } from "@/app/components/ui/Primitives";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

type Status = "draft" | "in-progress" | "submitted";
type DateRange = "all" | "7" | "30" | "90";
type ScoreBand = "all" | "85" | "65" | "50" | "0";

interface Row {
  key: string;
  status: Status;
  caseId: string;
  caseCode: string;
  caseTitle: string;
  region: BodyRegion;
  mode: ReportMode;
  date: string;
  score: number | null;
  detail: string;
  reportId?: string;
  draftId?: string;
  attemptId?: string;
  expired?: boolean;
  sample?: boolean;
}

const statusLabel: Record<Status, string> = { draft: "Draft", "in-progress": "Exam in progress", submitted: "Submitted" };
const selectClass = "h-10 w-full rounded-lg border border-border-subtle bg-background px-3 text-xs text-white outline-none transition focus:border-brand-400";
const labelClass = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-white/45";

export default function MyReportsPage() {
  const user = useSessionUser();
  const reportsQuery = useReportsQuery();
  const draftsQuery = useDraftsQuery();
  const reports = useReports(user.id);
  const drafts = useDrafts(user.id);
  const cases = usePublished("cases");
  const { account, ready } = useEntitlements(user);
  const hydrated = !!reportsQuery.data && !!draftsQuery.data && ready;
  const loadError = (!!reportsQuery.error && !reportsQuery.data) || (!!draftsQuery.error && !draftsQuery.data);
  const [now] = useState(() => Date.now());
  const [status, setStatus] = useState<Status | "all">("all");
  const [mode, setMode] = useState<ReportMode | "all">("all");
  const [region, setRegion] = useState<BodyRegion | "all">("all");
  const [range, setRange] = useState<DateRange>("all");
  const [band, setBand] = useState<ScoreBand>("all");
  const [pendingDelete, setPendingDelete] = useState<Row | null>(null);

  const rows = useMemo<Row[]>(() => {
    const caseFor = (id: string) => cases.find((item) => item.id === id);
    const draftRows: Row[] = drafts.map((draft) => {
      const item = caseFor(draft.caseId);
      const done = reportDomains.filter((domain) => draft.sections[domain.key]?.trim()).length;
      return { key: draft.id, status: "draft", caseId: draft.caseId, caseCode: item?.code ?? draft.caseId, caseTitle: item?.title ?? "Case unavailable", region: item?.region ?? "Elbow", mode: "coach", date: draft.updatedAt, score: null, detail: `${done}/${reportDomains.length} sections written`, draftId: draft.id };
    });
    const attemptRows: Row[] = account.attempts.filter((attempt) => attempt.status === "active").map((attempt) => {
      const item = caseFor(attempt.caseId);
      const left = attemptSecondsLeft(attempt);
      return { key: attempt.id, status: "in-progress", caseId: attempt.caseId, caseCode: item?.code ?? attempt.caseCode ?? attempt.caseId, caseTitle: item?.title ?? "Case unavailable", region: item?.region ?? "Elbow", mode: "exam", date: attempt.startedAt, score: null, detail: left > 0 ? `${Math.ceil(left / 60)} min remaining` : "Time expired — submit for marking", attemptId: attempt.id, expired: left === 0 };
    });
    const reportRows: Row[] = reports.map((report) => ({ key: report.id, status: "submitted", caseId: report.caseId, caseCode: report.caseCode, caseTitle: report.caseTitle, region: report.region, mode: report.mode, date: report.submittedAt, score: report.feedback.score, detail: `${report.feedback.gradeLabel}${report.timedOut ? " · submitted at time limit" : ""}`, reportId: report.id, sample: report.sample }));
    return [...attemptRows, ...draftRows, ...reportRows].sort((a, b) => (a.status === "submitted" ? 1 : 0) - (b.status === "submitted" ? 1 : 0) || b.date.localeCompare(a.date));
  }, [account.attempts, cases, drafts, reports]);

  const visible = rows.filter((row) => {
    if (status !== "all" && row.status !== status) return false;
    if (mode !== "all" && row.mode !== mode) return false;
    if (region !== "all" && row.region !== region) return false;
    if (range !== "all" && now - Date.parse(row.date) > Number(range) * 86_400_000) return false;
    if (band !== "all") {
      if (row.score === null) return false;
      const min = Number(band);
      const max = band === "85" ? 100 : band === "65" ? 84 : band === "50" ? 64 : 49;
      if (row.score < min || row.score > max) return false;
    }
    return true;
  });
  const filtersOn = [status, mode, region, range, band].some((value) => value !== "all");
  const clear = () => { setStatus("all"); setMode("all"); setRegion("all"); setRange("all"); setBand("all"); };
  const counts = { draft: drafts.length, "in-progress": rows.filter((row) => row.status === "in-progress").length, submitted: reports.length };

  return (
    <main className="mx-auto w-full max-w-[1480px] space-y-4 px-3 py-4 text-white sm:px-5 sm:py-6 lg:px-6">
      <PageHeader eyebrow="Report history" title="My Reports" description="Resume drafts, revisit feedback and Gold Standard comparisons, or start a fresh attempt. Submitted reports are locked and read-only." actions={<Link href="/cases" className={buttonStyles.primary}><Plus className="h-4 w-4" /> Start new report</Link>} />
      {loadError && <p role="alert" className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-100">We couldn&apos;t load your reports. <button type="button" onClick={() => { reportsQuery.refetch(); draftsQuery.refetch(); }} className="font-semibold underline">Try again</button></p>}

      <div className="grid grid-cols-3 gap-3">
        {(["draft", "in-progress", "submitted"] as const).map((key) => (
          <button key={key} type="button" onClick={() => setStatus(status === key ? "all" : key)} aria-pressed={status === key} className={`rounded-xl border p-3 text-left transition sm:p-4 ${status === key ? "border-brand-400 bg-brand-400/10" : "border-border-subtle bg-surface hover:border-white/25"}`}>
            <p className="text-xl font-bold sm:text-2xl">{hydrated ? counts[key] : "–"}</p>
            <p className="text-[11px] text-white/55">{key === "draft" ? "Drafts" : key === "in-progress" ? "Exams in progress" : "Submitted reports"}</p>
          </button>
        ))}
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5" aria-label="Report filters">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          <label><span className={labelClass}>Status</span><select value={status} onChange={(event) => setStatus(event.target.value as Status | "all")} className={selectClass}><option value="all">All statuses</option><option value="draft">Drafts</option><option value="in-progress">Exams in progress</option><option value="submitted">Submitted</option></select></label>
          <label><span className={labelClass}>Mode</span><select value={mode} onChange={(event) => setMode(event.target.value as ReportMode | "all")} className={selectClass}><option value="all">Coach & Examiner</option><option value="coach">Coach Mode</option><option value="exam">Examiner Mode</option></select></label>
          <label><span className={labelClass}>Body region</span><select value={region} onChange={(event) => setRegion(event.target.value as BodyRegion | "all")} className={selectClass}><option value="all">All regions</option>{bodyRegions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className={labelClass}>Date</span><select value={range} onChange={(event) => setRange(event.target.value as DateRange)} className={selectClass}><option value="all">Any time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></label>
          <label><span className={labelClass}>Score</span><select value={band} onChange={(event) => setBand(event.target.value as ScoreBand)} className={selectClass}><option value="all">Any score</option><option value="85">85–100% (HD)</option><option value="65">65–84%</option><option value="50">50–64%</option><option value="0">Below 50%</option></select></label>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-white/60"><span><b className="text-brand-300">{visible.length}</b> of {rows.length} entries</span>{filtersOn && <button type="button" onClick={clear} className={buttonStyles.ghost}><RotateCcw className="h-3.5 w-3.5" /> Clear filters</button>}</div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        {!hydrated ? <BrandLoader label="Loading your reports" /> : visible.length === 0 ? (
          <div className="p-5"><EmptyState icon={FileText} title={rows.length ? "No reports match these filters" : "No reports yet"} description={rows.length ? "Try clearing a filter." : "Choose a case, write your report and your drafts and feedback will be saved here."} action={rows.length ? <button type="button" onClick={clear} className={buttonStyles.primary}>Clear filters</button> : <Link href="/cases" className={buttonStyles.primary}>Browse cases</Link>} /></div>
        ) : (
          <ul className="divide-y divide-border-subtle">
            {visible.map((row) => (
              <li key={row.key} className="grid gap-3 px-4 py-4 sm:px-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] lg:items-center">
                <div className="flex min-w-0 items-start gap-3">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${row.score === null ? "border-border-subtle text-white/50" : scoreTone(row.score)}`}>{row.score === null ? (row.status === "draft" ? <PencilLine className="h-4 w-4" /> : <Timer className="h-4 w-4" />) : `${row.score}%`}</span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{row.caseTitle}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5"><Chip>{row.caseCode}</Chip><Chip tone={row.mode === "coach" ? "coach" : "exam"}>{row.mode === "coach" ? "Coach" : "Examiner"}</Chip><Chip tone={row.status === "submitted" ? "brand" : "warn"}>{statusLabel[row.status]}</Chip>{row.sample && <Chip>Sample</Chip>}</div>
                  </div>
                </div>
                <div className="text-xs text-white/60"><p>{row.status === "submitted" ? `Submitted ${formatDate(row.date)}` : row.status === "draft" ? `Saved ${formatDateTime(row.date)}` : `Started ${formatDateTime(row.date)}`}</p><p className="text-white/45">{row.region} · {row.detail}</p></div>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {row.status === "draft" && <>
                    <Link href={`/workspace/${row.caseId}?mode=coach&draft=${row.draftId}`} className={buttonStyles.coach}><PencilLine className="h-4 w-4" /> Resume & edit</Link>
                    <button type="button" onClick={() => setPendingDelete(row)} className={buttonStyles.secondary} aria-label={`Delete draft for ${row.caseCode}`}><Trash2 className="h-4 w-4" /> Delete</button>
                  </>}
                  {row.status === "in-progress" && <Link href={`/workspace/${row.caseId}?mode=exam&attempt=${row.attemptId}`} className={buttonStyles.exam}><Timer className="h-4 w-4" /> {row.expired ? "Submit for marking" : "Resume exam"}</Link>}
                  {row.status === "submitted" && <>
                    <Link href={`/workspace/${row.caseId}/feedback?report=${row.reportId}`} className={buttonStyles.primary}>Feedback</Link>
                    <Link href={`/workspace/${row.caseId}/feedback?report=${row.reportId}&tab=model`} className={buttonStyles.secondary}><Award className="h-4 w-4" /> Gold Standard</Link>
                    <Link href={`/workspace/${row.caseId}/feedback?report=${row.reportId}&tab=report`} className={buttonStyles.secondary}><Eye className="h-4 w-4" /> Submission</Link>
                    <Link href={`/cases/${row.caseId}`} className={buttonStyles.ghost}><FilePlus2 className="h-4 w-4" /> New attempt</Link>
                  </>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={!!pendingDelete}
        tone="danger"
        title="Delete this draft?"
        description={pendingDelete ? `${pendingDelete.caseCode} · ${pendingDelete.caseTitle}. The draft and everything written in it will be removed. This can't be undone.` : undefined}
        confirmLabel="Delete draft"
        onCancel={() => setPendingDelete(null)}
        onConfirm={async () => {
          const draftId = pendingDelete?.draftId;
          setPendingDelete(null);
          if (!draftId) return;
          try {
            await deleteDraft(draftId);
          } catch {
            // The failure is reported by the shared notification layer.
          }
        }}
      />
    </main>
  );
}
