"use client";

import { use } from "react";
import { demoCases, type CaseItem } from "@/lib/demo-data";
import {
  BrainIcon,
  CheckIcon,
  FileTextIcon,
  RefreshCwIcon,
  RocketIcon,
  ShieldCheckIcon,
} from "@/app/components/icons";
import Link from "next/link";

export default function CaseFeedbackPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const caseId = resolvedParams.id || "chest-case-01";
  const caseData: CaseItem = demoCases.find((c) => c.id === caseId) || demoCases[0];

  const score = 86;
  const grade = "Grade A — High Pass (OSCE Exam Ready)";

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      {/* Top Banner */}
      <div className="rounded-3xl border border-teal-500/30 bg-gradient-to-r from-surface via-[#172738] to-surface p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
                AI Coach & Examiner Assessment
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded border border-emerald-400/20">
                {grade}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Assessment Results: {caseData.title}
            </h1>
            <p className="mt-1 text-xs text-white/60">
              Evaluated against Gold Standard reports, accepted terminology, and university marking rubrics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 text-slate-950 font-extrabold text-2xl shadow-xl">
              {score}%
            </div>
            <Link
              href={`/workspace/${caseData.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow"
            >
              <RefreshCwIcon className="h-4 w-4" />
              Retry Case
            </Link>
          </div>
        </div>
      </div>

      {/* Grid Layout: Side-by-Side Comparison & Rubric Breakdown */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Cols: Side-by-Side Report Comparison & Feedback */}
        <div className="lg:col-span-7 space-y-6">
          {/* Side-by-Side Box */}
          <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <FileTextIcon className="h-5 w-5 text-teal-400" />
                Submitted Report vs. Expert Gold Standard
              </h2>
              <span className="text-[10px] font-bold text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded">
                Inline Diff View
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Student Submission */}
              <div className="rounded-2xl border border-white/10 bg-background/80 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-white">Your Submitted Report:</span>
                  <span className="text-[10px] font-semibold text-white/50">Student Draft</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-teal-400 block mb-1">Findings:</span>
                  <p className="text-white/80 leading-relaxed bg-surface p-2.5 rounded border border-white/5">
                    Focal area of <mark className="bg-emerald-500/30 text-emerald-200 px-1 rounded">increased opacity</mark> in the right mid-zone with <mark className="bg-emerald-500/30 text-emerald-200 px-1 rounded">air bronchograms</mark>, obscuring the <mark className="bg-amber-500/30 text-amber-200 px-1 rounded">right heart border</mark>. Cardiothoracic ratio normal.
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-teal-400 block mb-1">Impression:</span>
                  <p className="text-white/80 leading-relaxed bg-surface p-2.5 rounded border border-white/5">
                    Right middle lobe consolidation / pneumonia.
                  </p>
                </div>
              </div>

              {/* Expert Gold Standard */}
              <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-teal-500/20 pb-2">
                  <span className="font-bold text-teal-300">Expert Gold Standard:</span>
                  <span className="text-[10px] font-semibold text-teal-400">FRANZCR Exemplar</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-teal-300 block mb-1">Findings:</span>
                  <p className="text-white/90 leading-relaxed bg-surface p-2.5 rounded border border-teal-500/20">
                    {caseData.goldStandard.findings}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-teal-300 block mb-1">Impression:</span>
                  <p className="text-white/90 leading-relaxed bg-surface p-2.5 rounded border border-teal-500/20">
                    {caseData.goldStandard.impression}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-white/50 text-center pt-2">
              Authored by: <strong className="text-teal-300">{caseData.goldStandard.author}</strong>
            </p>
          </div>

          {/* Deep Clinical Feedback Box */}
          <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BrainIcon className="h-5 w-5 text-teal-400" />
              Detailed Clinical Feedback & Wording Suggestions
            </h3>

            {/* Strengths */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
              <p className="font-bold text-emerald-400 text-xs flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4" /> Reporting Strengths:
              </p>
              <ul className="list-disc list-inside text-xs text-white/80 space-y-1">
                <li>Accurately identified air bronchograms within the focal opacity.</li>
                <li>Recognized right cardiac border obscuration (silhouette sign).</li>
                <li>Appropriate negative reporting of pleural effusion and pneumothorax.</li>
              </ul>
            </div>

            {/* Why Missed Finding Matters */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2 text-xs">
              <p className="font-bold text-amber-400 text-xs flex items-center gap-1.5">
                💡 Why Missed Findings Matter (Clinical Impact):
              </p>
              <p className="text-white/80 leading-relaxed">
                {caseData.whyItMatters.clinicalImpact}
              </p>
              <div className="mt-2 p-2.5 rounded-xl bg-background/80 border border-white/10 text-teal-300 font-medium">
                <strong>Remediation Tip:</strong> {caseData.whyItMatters.remediationTip}
              </div>
            </div>

            {/* Accepted Terminology */}
            <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 space-y-2 text-xs">
              <p className="font-bold text-teal-300 flex items-center gap-1.5">
                📚 Recommended Radiographic Vocabulary:
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {caseData.acceptedTerminology.map((term) => (
                  <span key={term} className="text-[11px] font-bold text-teal-300 bg-teal-500/20 px-2.5 py-1 rounded-lg border border-teal-500/30">
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Marking Rubric Checklist & Next Actions */}
        <div className="lg:col-span-5 space-y-6">
          {/* Predefined Marking Rubric Table */}
          <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheckIcon className="h-5 w-5 text-teal-400" />
              Predefined Marking Rubric
            </h3>
            <p className="text-xs text-white/60">
              Evaluated against university examination marking schemes
            </p>

            <div className="space-y-3 text-xs">
              {caseData.markingCriteria.map((m) => (
                <div key={m.criterion} className="p-3.5 rounded-2xl bg-background/80 border border-white/10 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white line-clamp-1">{m.criterion}</span>
                    <span className="text-xs font-black text-emerald-400">
                      {m.maxPoints - 3}/{m.maxPoints} pts
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {m.keyPoints.map((kp) => (
                      <span key={kp} className="text-[10px] text-white/50 bg-white/5 px-2 py-0.5 rounded">
                        ✓ {kp}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 text-right">
              <span className="text-sm font-extrabold text-emerald-400">
                Total Score: 86 / 100 Points
              </span>
            </div>
          </div>

          {/* Action Card */}
          <div className="rounded-3xl border border-teal-500/30 bg-teal-500/10 p-6 space-y-4 text-center">
            <h4 className="text-base font-bold text-white">Ready for the next case?</h4>
            <p className="text-xs text-white/70">
              Continue your study streak to maintain exam readiness and anatomical precision.
            </p>
            <div className="space-y-2">
              <Link
                href={`/workspace/${caseData.id}/gold-standard`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-teal-400/50 bg-teal-500/10 py-2.5 text-xs font-bold text-teal-200 hover:bg-teal-500/20"
              >
                Review Gold Standard Report
              </Link>
              <Link
                href="/cases"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-400 py-3 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow"
              >
                <RocketIcon className="h-4 w-4" />
                Select Next Case in Library
              </Link>
              <Link
                href="/dashboard"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-surface-hover py-2.5 text-xs font-bold text-white border border-white/10 hover:bg-white/10"
              >
                Return to Student Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
