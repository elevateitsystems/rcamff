"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { demoReportHistory, type StudentReportSubmission } from "@/lib/demo-data";
import { CheckIcon, ClockIcon, RefreshCwIcon, XIcon } from "@/app/components/icons";

/* ── Sorting ─────────────────────────────────── */
type SortKey = "caseTitle" | "mode" | "status" | "score" | "mark" | "dateSubmitted";
type SortDirection = "asc" | "desc";

const STATUS_ORDER: Record<string, number> = {
  Completed: 0,
  "In Progress": 1,
  Draft: 2,
};
const MARK_ORDER: Record<string, number> = {
  "High Distinction": 0,
  Distinction: 1,
  Credit: 2,
};

const REPORT_IMAGES: Record<string, string> = {
  "chest-case-01": "/assets/chest_xray.png",
  "wrist-case-03": "/assets/chest_xray1.png",
};

function getReportImage(caseId: string) {
  return REPORT_IMAGES[caseId] ?? "/assets/chest_xray.png";
}

function parseDate(date: string, time: string) {
  const ts = Date.parse(`${date} ${time}`);
  return Number.isNaN(ts) ? 0 : ts;
}

function sortReports(
  list: StudentReportSubmission[],
  key: SortKey,
  dir: SortDirection,
) {
  return [...list].sort((a, b) => {
    let r = 0;
    if (key === "caseTitle") r = a.caseTitle.localeCompare(b.caseTitle);
    else if (key === "mode") r = a.mode.localeCompare(b.mode);
    else if (key === "status") r = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    else if (key === "score") r = (a.score ?? -1) - (b.score ?? -1);
    else if (key === "mark") {
      r =
        (a.mark ? (MARK_ORDER[a.mark] ?? 99) : 100) -
        (b.mark ? (MARK_ORDER[b.mark] ?? 99) : 100);
    } else if (key === "dateSubmitted") {
      r =
        parseDate(a.dateSubmitted, a.timeSubmitted) -
        parseDate(b.dateSubmitted, b.timeSubmitted);
    }
    return dir === "asc" ? r : -r;
  });
}

/* ── Circular score ──────────────────────────── */
function CircularScore({ score }: { score: number }) {
  const radius = 15.9155;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const stroke =
    score >= 80
      ? "#34d399"
      : score >= 60
        ? "var(--color-brand-400)"
        : "#f87171";
  const text =
    score >= 80
      ? "text-emerald-400"
      : score >= 60
        ? "text-brand-400"
        : "text-red-400";

  return (
    <div className="relative h-11 w-11 shrink-0">
      <svg className="h-11 w-11 -rotate-90" viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="transparent"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="3"
        />
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="transparent"
          stroke={stroke}
          strokeWidth="3"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center text-[11px] font-bold ${text}`}
      >
        {score}%
      </span>
    </div>
  );
}

/* ── Sortable header ─────────────────────────── */
function SortableHeader({
  label,
  sortKey,
  currentKey,
  direction,
  onSort,
}: {
  label: string;
  sortKey: SortKey;
  currentKey: SortKey;
  direction: SortDirection;
  onSort: (k: SortKey) => void;
}) {
  const active = currentKey === sortKey;
  return (
    <th className="px-3 py-3 font-medium">
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="group inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-500 transition hover:text-brand-300"
      >
        {label}
        <span
          className={
            active
              ? "text-brand-400 opacity-100"
              : "opacity-40 group-hover:opacity-70"
          }
        >
          {active && direction === "asc" ? (
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          ) : (
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </span>
      </button>
    </th>
  );
}

/* ── Page ────────────────────────────────────── */
export default function MyReportsPage() {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(
    demoReportHistory[0]?.id ?? null,
  );
  const [activeTab, setActiveTab] = useState("All Reports");
  const [previewTab, setPreviewTab] = useState("Preview");
  const [sortKey, setSortKey] = useState<SortKey>("dateSubmitted");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection(key === "dateSubmitted" || key === "score" ? "desc" : "asc");
    }
  };

  const reports = useMemo(() => {
    let list = demoReportHistory;
    if (activeTab === "In Progress") list = list.filter((r) => r.status === "In Progress");
    else if (activeTab === "Completed") list = list.filter((r) => r.status === "Completed");
    else if (activeTab === "Drafts") list = list.filter((r) => r.status === "Draft");
    return sortReports(list, sortKey, sortDirection);
  }, [activeTab, sortKey, sortDirection]);

  const selectedReport =
    reports.find((r) => r.id === selectedReportId) ??
    demoReportHistory.find((r) => r.id === selectedReportId) ??
    reports[0];

  const tabs = ["All Reports", "In Progress", "Completed", "Drafts", "Flagged"];

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto w-full max-w-[1480px] px-3 py-5 sm:px-5 sm:py-6 lg:px-6">
        {/* Page title – profile / top nav is in your app layout */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Reports</h1>
            <p className="mt-0.5 text-sm text-slate-400">
              View, manage and continue your reporting practice.
            </p>
          </div>
          <Link href="/new-report" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-background transition hover:bg-brand-400 xl:mr-[380px]">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Report
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
          {/* LEFT */}
          <div className="space-y-5">
            {/* Tabs */}
            <div className="flex gap-1 overflow-x-auto border-b border-white/10">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 border-b-2 px-4 pb-3 text-sm font-medium ${
                    activeTab === tab
                      ? "border-brand-400 text-brand-300"
                      : "border-transparent text-slate-400 hover:text-brand-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search + filters */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 transition focus-within:border-brand-400/50">
                <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by case ID, region, keyword..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                />
              </div>
              {["All Modes", "All Regions", "All Time"].map((f) => (
                <button
                  key={f}
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300"
                >
                  {f}
                  <svg className="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ))}
              <button className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>
            </div>

            {/* Smart Filters */}
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Smart Filters
              </span>
              <div className="flex gap-2">
                {[
                  { icon: <ClockIcon className="h-3.5 w-3.5" />, label: "Recently completed" },
                  {
                    icon: (
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    ),
                    label: "Drafts",
                  },
                  {
                    icon: (
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    label: "Needs review",
                  },
                  {
                    icon: (
                      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ),
                    label: "Favourites",
                  },
                  { icon: <RefreshCwIcon className="h-3.5 w-3.5" />, label: "Retry failed reports" },
                ].map((f) => (
                  <button
                    key={f.label}
                    className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300"
                  >
                    {f.icon}
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-white/10">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead className="bg-white/[0.04] text-[10px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-3 py-3 font-medium">Report</th>
                      <SortableHeader label="Case Details" sortKey="caseTitle" currentKey={sortKey} direction={sortDirection} onSort={handleSort} />
                      <SortableHeader label="Mode" sortKey="mode" currentKey={sortKey} direction={sortDirection} onSort={handleSort} />
                      <SortableHeader label="Status" sortKey="status" currentKey={sortKey} direction={sortDirection} onSort={handleSort} />
                      <SortableHeader label="Score" sortKey="score" currentKey={sortKey} direction={sortDirection} onSort={handleSort} />
                      <SortableHeader label="Mark" sortKey="mark" currentKey={sortKey} direction={sortDirection} onSort={handleSort} />
                      <SortableHeader label="Last Updated" sortKey="dateSubmitted" currentKey={sortKey} direction={sortDirection} onSort={handleSort} />
                      <th className="w-10 px-2 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {reports.map((rep) => {
                      const selected = selectedReportId === rep.id;
                      return (
                        <tr
                          key={rep.id}
                          onClick={() => setSelectedReportId(rep.id)}
                          className={`cursor-pointer transition-colors ${
                            selected ? "bg-brand-500/10" : "hover:bg-white/[0.03]"
                          }`}
                        >
                          <td className="px-3 py-3">
                            <div
                              className={`relative h-12 w-12 overflow-hidden rounded-lg border bg-slate-900/80 ${
                                selected ? "border-brand-400/40" : "border-white/10"
                              }`}
                            >
                              <Image src={getReportImage(rep.caseId)} alt="" fill sizes="48px" className="object-cover grayscale" />
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <div className="flex items-start gap-1.5">
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-white">{rep.caseTitle}</p>
                                <p className="mt-0.5 text-[11px] text-slate-500">ID: {rep.caseId}</p>
                                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                  <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-slate-300">
                                    {rep.region}
                                  </span>
                                  <span className="text-[10px] text-slate-500">{rep.viewsLabel}</span>
                                </div>
                              </div>
                              {rep.favourite && (
                                <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold text-slate-300">
                              {rep.mode === "Coach" ? "Coach Mode" : "Examiner Mode"}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                rep.status === "Completed"
                                  ? "bg-emerald-500/15 text-emerald-400"
                                  : rep.status === "In Progress"
                                    ? "bg-brand-500/15 text-brand-400"
                                    : "bg-slate-500/15 text-slate-400"
                              }`}
                            >
                              {rep.status}
                            </span>
                            <p className="mt-1 text-[10px] text-slate-500">
                              {rep.status === "Draft"
                                ? "Not submitted"
                                : rep.feedbackReceived
                                  ? "Feedback received"
                                  : "—"}
                            </p>
                          </td>
                          <td className="px-3 py-3">
                            {rep.score != null ? <CircularScore score={rep.score} /> : <span className="text-slate-600">—</span>}
                          </td>
                          <td className="px-3 py-3">
                            {rep.mark ? (
                              <span
                                className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                  rep.mark === "High Distinction"
                                    ? "bg-emerald-500/15 text-emerald-400"
                                    : rep.mark === "Distinction"
                                      ? "bg-brand-500/15 text-brand-400"
                                      : "bg-slate-500/15 text-slate-400"
                                }`}
                              >
                                {rep.mark}
                              </span>
                            ) : (
                              <span className="text-slate-600">—</span>
                            )}
                          </td>
                          <td className="px-3 py-3 text-slate-400">
                            <p className="whitespace-nowrap">{rep.dateSubmitted}</p>
                            <p className="text-[10px] text-slate-500">{rep.timeSubmitted}</p>
                          </td>
                          <td className="px-2 py-3">
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="rounded p-1 text-slate-500 transition hover:bg-brand-400/10 hover:text-brand-300"
                            >
                              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
                <span className="text-xs text-slate-500">
                  Showing 1 to {reports.length} of 28 reports
                </span>
                <div className="flex items-center gap-1.5">
                  <button className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded bg-brand-500 text-sm font-medium text-background">1</button>
                  <button className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-sm text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300">2</button>
                  <button className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-sm text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300">3</button>
                  <button className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-sm text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300">4</button>
                  <span className="px-1 text-slate-500">…</span>
                  <button className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <button className="flex items-center gap-1.5 rounded border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300">
                  7 per page
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          {selectedReport && (
            <div className="h-fit rounded-xl border border-white/10 bg-surface/55 p-5">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h2 className="text-base font-bold text-white">{selectedReport.caseTitle}</h2>
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    ID: {selectedReport.caseId}
                    <span className="mx-1 text-slate-600">•</span>
                    {selectedReport.viewsLabel}
                    <span className="mx-1 text-slate-600">•</span>
                    <span
                      className={
                        selectedReport.status === "Completed"
                          ? "text-emerald-400"
                          : selectedReport.status === "In Progress"
                            ? "text-brand-400"
                            : "text-slate-400"
                      }
                    >
                      {selectedReport.status}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {selectedReport.mode === "Coach" ? "Coach Mode" : "Examiner Mode"}
                    <span className="mx-1 text-slate-600">•</span>
                    {selectedReport.dateSubmitted} at {selectedReport.timeSubmitted}
                  </p>
                </div>
                <button onClick={() => setSelectedReportId(null)} className="text-slate-500 transition hover:text-brand-300">
                  <XIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-4 flex gap-4 border-b border-white/10">
                {["Preview", "Feedback", "Details"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setPreviewTab(tab)}
                    className={`pb-2.5 text-xs font-medium ${
                      previewTab === tab
                        ? "border-b-2 border-brand-400 text-brand-300"
                        : "text-slate-400"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="mb-5 grid grid-cols-3 gap-2">
                {(selectedReport.views ?? ["PA View", "Lateral View", "Oblique View"])
                  .slice(0, 3)
                  .map((view) => (
                    <div key={view}>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-slate-900">
                        <Image src={getReportImage(selectedReport.caseId)} alt="" fill sizes="110px" className="object-cover grayscale" />
                        <span className="absolute left-1.5 top-1.5 rounded bg-black/60 px-1 py-0.5 text-[9px] font-bold text-white">
                          R
                        </span>
                      </div>
                      <p className="mt-1.5 text-center text-[10px] text-slate-400">{view}</p>
                    </div>
                  ))}
              </div>

              <div className="mb-5">
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Report Summary (AABCS)
                </h3>
                <div className="space-y-2 text-xs">
                  {["Adequacy", "Bones", "Cartilage / Joints", "Soft Tissues"].map((item) => (
                    <div key={item} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-300">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                          <CheckIcon className="h-3 w-3" />
                        </div>
                        {item}
                      </div>
                      <span className="text-slate-500">Completed</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="mb-2 w-full rounded-lg bg-brand-500 py-3 text-sm font-bold text-background transition hover:bg-brand-400">
                Open Full Report
              </button>
              <button className="mb-3 w-full rounded-lg border border-white/10 bg-white/[0.04] py-2.5 text-xs font-semibold text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300">
                View AI Feedback
              </button>
              <div className="mb-2 grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2.5 text-xs font-semibold text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300">
                  <RefreshCwIcon className="h-3.5 w-3.5" /> Practice Again
                </button>
                <button className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2.5 text-xs font-semibold text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF
                </button>
              </div>
              <button className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/20">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                Archive Report
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
