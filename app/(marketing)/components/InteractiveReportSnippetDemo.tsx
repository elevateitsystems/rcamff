"use client";

import { useState } from "react";
import { BrainIcon, CheckIcon, EyeIcon, FileTextIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";

export function InteractiveReportSnippetDemo() {
  const [reportInput, setReportInput]
    = useState("There is a dark shadow in the right middle lung zone. The heart border is blurry. No fluid seen.");
  const [evaluated, setEvaluated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEvaluate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEvaluated(true);
    }, 600);
  };

  return (
    <section className="py-16 border-t border-white/10">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            Interactive Homepage Practice
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white tracking-tight">
            Try WriteXrayReports Live
          </h2>
          <p className="mt-1 text-sm text-white/60">
            Type your findings for this sample Chest X-Ray below and hit test to see how the AI Coach assesses your work against the Gold Standard.
          </p>
        </div>
        <Link
          href="/workspace/chest-case-01"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow-lg shadow-teal-500/20"
        >
          <RocketIcon className="h-4 w-4" />
          Open Full Interactive Workspace
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-surface/90 rounded-2xl border border-white/10 p-5 sm:p-6 shadow-2xl">
        {/* Left Col: X-ray Image Preview */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-white/10 bg-black">
            <Image
              src="/assets/chest_xray.png"
              alt="PA Chest X-ray Demo"
              fill
              className="object-cover"
            />
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded text-[11px] font-bold text-white border border-white/10">
              Demo Case #01: Chest PA View
            </div>
            <div className="absolute bottom-3 right-3 bg-teal-500/90 text-slate-950 font-extrabold px-2 py-0.5 rounded text-[10px]">
              Click to view DICOM tools in full workspace
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-background/60 p-3 text-xs text-white/70">
            <p className="font-bold text-white mb-1">Clinical Indication:</p>
            <p className="text-white/60 text-[11px]">
              58M with 4-day productive cough, fever (38.6°C), and right pleuritic chest pain. Rule out consolidation.
            </p>
          </div>
        </div>

        {/* Right Col: Student Input + AI Assessment */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <FileTextIcon className="h-4 w-4 text-teal-400" />
                Write Your Radiographic Findings (Student Input):
              </label>
              <span className="text-[10px] text-white/40">You write the report</span>
            </div>

            <textarea
              rows={4}
              value={reportInput}
              onChange={(e) => setReportInput(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-background p-3 text-xs text-white placeholder-white/40 focus:border-teal-400 focus:outline-none transition-colors"
              placeholder="Describe opacity, silhouette sign, cardiothoracic ratio, pleural space..."
            />

            <div className="mt-3 flex items-center justify-between">
              <p className="text-[11px] text-white/40">
                Tip: Try using terms like &ldquo;focal opacity&rdquo; and &ldquo;silhouette sign&rdquo;.
              </p>
              <button
                onClick={handleEvaluate}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:from-teal-400 hover:to-emerald-400 transition-all shadow-md"
              >
                {loading ? (
                  <span>Evaluating...</span>
                ) : (
                  <>
                    <BrainIcon className="h-4 w-4" />
                    Assess My Report
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Coach Assessment Result */}
          {evaluated && (
            <div className="rounded-xl border border-teal-500/30 bg-teal-500/10 p-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-teal-500/20 pb-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-400 text-slate-950 font-bold text-xs">
                    84%
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">AI Coach Feedback Result</h4>
                    <p className="text-[10px] text-teal-300 font-semibold">Grade A — Good Anatomical Recognition</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-teal-300 bg-teal-400/20 px-2 py-0.5 rounded">
                  Coach Mode
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-surface/80 p-2.5 border border-white/10">
                  <p className="font-bold text-emerald-400 flex items-center gap-1 mb-1">
                    <CheckIcon className="h-3.5 w-3.5" /> What You Did Well:
                  </p>
                  <p className="text-[11px] text-white/70">
                    Correctly located pathology in the right middle zone and noted the right heart border involvement.
                  </p>
                </div>
                <div className="rounded-lg bg-surface/80 p-2.5 border border-white/10">
                  <p className="font-bold text-amber-400 flex items-center gap-1 mb-1">
                    💡 Accepted Terminology Suggestion:
                  </p>
                  <p className="text-[11px] text-white/70">
                    Replace &ldquo;dark shadow&rdquo; with <strong className="text-teal-300">&ldquo;focal parenchymal opacity&rdquo;</strong> and &ldquo;blurry heart border&rdquo; with <strong className="text-teal-300">&ldquo;positive silhouette sign&rdquo;</strong>.
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-teal-500/20 flex items-center justify-between text-[11px]">
                <span className="text-white/60">Expert Gold Standard: &ldquo;Right middle lobe consolidation obscuring right heart border...&rdquo;</span>
                <Link href="/workspace/chest-case-01/feedback" className="font-bold text-teal-300 hover:underline">
                  Full Evaluation View &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
