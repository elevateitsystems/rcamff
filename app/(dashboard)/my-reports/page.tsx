"use client";

import { useState } from "react";
import { demoReportHistory, type StudentReportSubmission } from "@/lib/demo-data";
import { CheckIcon, ClockIcon, EyeIcon, RefreshCwIcon, XIcon } from "@/app/components/icons";
import Link from "next/link";

export default function MyReportsPage() {
  const [selectedReportModal, setSelectedReportModal] = useState<StudentReportSubmission | null>(null);
  const [query, setQuery] = useState("");
  const [modeFilter, setModeFilter] = useState<"All" | StudentReportSubmission["mode"]>("All");
  const filteredReports = demoReportHistory.filter((report) => {
    const matchesMode = modeFilter === "All" || report.mode === modeFilter;
    const matchesQuery = report.caseTitle.toLowerCase().includes(query.toLowerCase());
    return matchesMode && matchesQuery;
  });

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            Student Report Submissions
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            My Submitted Reports
          </h1>
          <p className="mt-1 text-sm text-white/60">
            What have I completed previously? Review saved reports, feedback, missed findings and Gold Standard comparisons.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-300 bg-surface px-3 py-2 rounded-xl border border-white/10">
          <ClockIcon className="h-4 w-4 text-teal-400" />
          <span>{filteredReports.length} Reports Found</span>
        </div>
      </div>

      <div className="mb-5 grid gap-3 rounded-2xl border border-white/10 bg-surface/80 p-4 sm:grid-cols-[1fr_auto]">
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search previous reports…" className="rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none placeholder:text-white/35 focus:border-teal-400" />
        <select value={modeFilter} onChange={(event) => setModeFilter(event.target.value as "All" | StudentReportSubmission["mode"])} className="rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-teal-400">
          <option value="All">All reporting modes</option><option value="Coach">Coach Mode</option><option value="Examiner">Examiner Mode</option>
        </select>
      </div>

      <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-white">
            <thead>
              <tr className="border-b border-white/10 text-white/50 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Case Title</th>
                <th className="py-3 px-4">Date Submitted</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Competency Score</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredReports.map((rep) => (
                <tr key={rep.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">
                    {rep.caseTitle}
                  </td>
                  <td className="py-4 px-4 text-white/60">{rep.dateSubmitted}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded ${
                        rep.mode === "Coach"
                          ? "text-teal-300 bg-teal-500/10 border border-teal-500/20"
                          : "text-purple-300 bg-purple-500/10 border border-purple-500/20"
                      }`}
                    >
                      {rep.mode} Mode
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-extrabold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded">
                      {rep.score}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedReportModal(rep)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-500/10 text-teal-300 font-semibold border border-teal-500/20 hover:bg-teal-500/20"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      View Assessment
                    </button>
                    <Link
                      href={`/workspace/${rep.caseId}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-hover text-white font-semibold border border-white/10 hover:bg-white/10"
                    >
                      <RefreshCwIcon className="h-3.5 w-3.5" />
                      Retry Case
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assessment Modal View */}
      {selectedReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-teal-500/30 bg-surface p-6 shadow-2xl">
            <button
              onClick={() => setSelectedReportModal(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <XIcon className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded border border-emerald-400/20">
                Score: {selectedReportModal.score}%
              </span>
              <span className="text-xs font-bold text-white/70">
                {selectedReportModal.feedback.overallGrade}
              </span>
            </div>

            <h2 className="text-xl font-bold text-white">{selectedReportModal.caseTitle}</h2>
            <p className="text-xs text-white/50 mt-0.5">Submitted on {selectedReportModal.dateSubmitted}</p>

            <div className="mt-6 space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                <p className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                  <CheckIcon className="h-4 w-4" /> Accurate Reporting Strengths:
                </p>
                <ul className="list-disc list-inside space-y-1 text-white/80">
                  {selectedReportModal.feedback.strengths.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <p className="font-bold text-amber-400 flex items-center gap-1.5 text-sm">
                  💡 Why Missed Findings Matter (Clinical Impact):
                </p>
                <p className="text-white/80 leading-relaxed">
                  {selectedReportModal.feedback.whyItMatters}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 space-y-2">
                <p className="font-bold text-teal-300 flex items-center gap-1.5 text-sm">
                  📚 Accepted Radiographic Terminology Suggestions:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedReportModal.feedback.suggestedTerminology.map((term, idx) => (
                    <div key={idx} className="p-2 rounded bg-background border border-white/10 text-[11px]">
                      <span className="line-through text-red-400">{term.original}</span>
                      <span className="mx-1">&rarr;</span>
                      <span className="font-bold text-teal-300">{term.suggested}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => setSelectedReportModal(null)}
                className="px-4 py-2 rounded-xl bg-surface-hover text-xs font-semibold text-white border border-white/10 hover:bg-white/10"
              >
                Close Assessment
              </button>
              <Link
                href={`/workspace/${selectedReportModal.caseId}`}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-teal-400 text-xs font-bold text-slate-950 hover:bg-teal-300 shadow"
              >
                <RefreshCwIcon className="h-4 w-4" />
                Retry Case
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
