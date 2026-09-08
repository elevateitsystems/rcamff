"use client";

import { useState } from "react";
import { demoCases, demoReportHistory, demoStudentProfile, type StudentReportSubmission } from "@/lib/demo-data";
import { BarChartIcon, BrainIcon, CheckIcon, EyeIcon, FileTextIcon, GraduationCapIcon, RefreshCwIcon, RocketIcon, ShieldCheckIcon, XIcon } from "@/app/components/icons";
import Link from "next/link";

export default function StudentDashboardPage() {
  const profile = demoStudentProfile;
  const [selectedReportModal, setSelectedReportModal] = useState<StudentReportSubmission | null>(null);

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-teal-500/30 bg-gradient-to-r from-surface via-[#172738] to-surface p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
                {profile.profession} Student Portal &bull; {profile.institution}
              </span>
              <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/20">
                🔥 {profile.streakDays}-Day Streak
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Welcome back, {profile.name}!
            </h1>
            <p className="mt-2 text-sm text-white/70">
              You are currently on track for your upcoming OSCE Radiographic Reporting Examination.
            </p>
          </div>

          {/* Exam Readiness Indicator Badge */}
          <div className="flex items-center gap-4 rounded-2xl border border-teal-500/30 bg-slate-950/80 p-4 shadow-inner">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 text-slate-950 font-extrabold text-xl shadow-lg">
              {profile.examReadinessScore}%
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                OSCE Exam Readiness Index
              </p>
              <h3 className="text-base font-extrabold text-teal-300">
                OSCE Exam Ready 🎯
              </h3>
              <p className="text-[11px] text-white/60">
                High probability of Grade A pass
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="What should I do next?">
        <Link href="/cases" className="rounded-2xl border border-teal-400 bg-teal-400 p-4 text-sm font-bold text-[#172738] hover:bg-teal-300">
          Start New Case
          <span className="mt-1 block text-[11px] font-medium opacity-75">Choose what to practise next.</span>
        </Link>
        <Link href="/workspace/chest-case-01" className="rounded-2xl border border-white/10 bg-surface p-4 text-sm font-bold text-white hover:bg-surface-hover">
          Continue Previous Report
          <span className="mt-1 block text-[11px] font-medium text-white/55">Return to your active workspace.</span>
        </Link>
        <Link href="/my-reports" className="rounded-2xl border border-white/10 bg-surface p-4 text-sm font-bold text-white hover:bg-surface-hover">
          Review Feedback
          <span className="mt-1 block text-[11px] font-medium text-white/55">Open reports you completed.</span>
        </Link>
        <Link href="/progress" className="rounded-2xl border border-white/10 bg-surface p-4 text-sm font-bold text-white hover:bg-surface-hover">
          View Progress
          <span className="mt-1 block text-[11px] font-medium text-white/55">See strengths and next priorities.</span>
        </Link>
      </section>

      {/* Metrics Row */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
            <FileTextIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{profile.casesCompleted}</p>
            <p className="text-xs text-white/60">Total Reports Completed</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheckIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{profile.averageScore}%</p>
            <p className="text-xs text-white/60">Average Evaluation Score</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <GraduationCapIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">4 Cases</p>
            <p className="text-xs text-white/60">Available in Demo Library</p>
          </div>
        </div>
      </div>

      {/* Competency Breakdown & Recommendations Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Competency Progress Bars */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChartIcon className="h-5 w-5 text-teal-400" />
                Reporting Competency Breakdown
              </h2>
              <p className="text-xs text-white/60">
                Mapped to university radiographic reporting rubrics
              </p>
            </div>
            <span className="text-xs font-bold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded">
              Updated Live
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-white">Anatomy Identification & Landmark Trace</span>
                <span className="font-bold text-teal-300">{profile.competencyRadar.anatomy}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full"
                  style={{ width: `${profile.competencyRadar.anatomy}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-white">Accepted Radiographic Terminology</span>
                <span className="font-bold text-teal-300">{profile.competencyRadar.terminology}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full"
                  style={{ width: `${profile.competencyRadar.terminology}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-white">Systematic Report Structure & Findings</span>
                <span className="font-bold text-teal-300">{profile.competencyRadar.structure}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full"
                  style={{ width: `${profile.competencyRadar.structure}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-white">Clinical Pathology Detection</span>
                <span className="font-bold text-amber-400">{profile.competencyRadar.pathology}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-teal-400 rounded-full"
                  style={{ width: `${profile.competencyRadar.pathology}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-white">Secondary / Incidental Findings</span>
                <span className="font-bold text-amber-400">{profile.competencyRadar.secondaryFindings}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
                  style={{ width: `${profile.competencyRadar.secondaryFindings}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Targeted Recommendations */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BrainIcon className="h-5 w-5 text-teal-400" />
              <h2 className="text-lg font-bold text-white">Recommended Practice</h2>
            </div>
            <p className="text-xs text-white/70 leading-relaxed mb-4">
              Based on your recent scores, improving <strong className="text-teal-300">Secondary Findings</strong> in fracture cases will give you the biggest boost for OSCE exams.
            </p>

            <div className="space-y-3">
              {demoCases.slice(2, 4).map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-2xl border border-white/10 bg-background/80 flex items-center justify-between gap-3 hover:border-teal-500/40 transition-colors"
                >
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{c.title}</h4>
                    <p className="text-[10px] text-teal-400 font-medium">{c.pathology}</p>
                  </div>
                  <Link
                    href={`/cases/${c.id}`}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-teal-400 text-[11px] font-bold text-slate-950 hover:bg-teal-300 shadow"
                  >
                    Practice
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/cases"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-surface-hover py-2.5 text-xs font-bold text-teal-300 border border-white/10 hover:bg-white/10"
          >
            <RocketIcon className="h-4 w-4" />
            Explore Full Case Library
          </Link>
        </div>
      </div>

      {/* Submitted Reports History Table */}
      <div className="mt-10 rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-white">Recent Submitted Reports & Feedback</h2>
            <p className="text-xs text-white/60">Review past assessment details, score breakdowns, and Gold Standards</p>
          </div>
          <Link
            href="/my-reports"
            className="text-xs font-bold text-teal-300 hover:underline"
          >
            View All History &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-white">
            <thead>
              <tr className="border-b border-white/10 text-white/50 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Case Title</th>
                <th className="py-3 px-4">Date Submitted</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {demoReportHistory.map((rep) => (
                <tr key={rep.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white">
                    {rep.caseTitle}
                  </td>
                  <td className="py-3.5 px-4 text-white/60">{rep.dateSubmitted}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        rep.mode === "Coach"
                          ? "text-teal-300 bg-teal-500/10 border border-teal-500/20"
                          : "text-purple-300 bg-purple-500/10 border border-purple-500/20"
                      }`}
                    >
                      {rep.mode} Mode
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-extrabold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                      {rep.score}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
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
              {/* Strengths */}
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

              {/* Why Missed Finding Matters */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <p className="font-bold text-amber-400 flex items-center gap-1.5 text-sm">
                  💡 Why Missed Findings Matter (Clinical Impact):
                </p>
                <p className="text-white/80 leading-relaxed">
                  {selectedReportModal.feedback.whyItMatters}
                </p>
              </div>

              {/* Terminology Recommendations */}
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
                Close Feedback View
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
