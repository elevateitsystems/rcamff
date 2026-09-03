import { BrainIcon, CheckIcon, EyeIcon, FileTextIcon, GraduationCapIcon, RefreshCwIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";

export default function HowItWorksPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3.5 py-1 rounded-full border border-teal-500/20">
          How WriteXrayReports Works
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          From Case Review to Gold Standard Mastery
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/70">
          Discover how our student-centric reporting workspace and AI Educational Coach accelerate your journey from student to exam-ready clinical practitioner.
        </p>
      </div>

      {/* 4 Interactive Feature Breakdown Cards */}
      <div className="mt-14 flex flex-col gap-12">
        {/* Step 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 1: CLINICAL HISTORY & DICOM VIEWER
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              1. Review Clinical History & Radiographic Images
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Every case comes with authentic clinical indications, referring physician questions, patient demographics, and high-resolution multi-view radiographs. Use interactive DICOM tools to inspect every detail:
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-xs text-white/80 pt-2">
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Zoom & Pan controls
              </li>
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Invert colors (B&W / W&B)
              </li>
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Bone & Lung presets
              </li>
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Grid overlay ruler
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
              <Image
                src="/assets/chest_xray.png"
                alt="Interactive DICOM Viewer Preview"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-slate-900/90 border border-white/10 px-3 py-2 rounded-xl text-xs text-white">
                <span className="font-semibold text-teal-300">Tool Active: Bone Contrast Windowing</span>
                <span className="text-[10px] text-white/50">100% Zoom</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 lg:order-2 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 2: STRUCTURED REPORT EDITOR
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              2. You Draft the Radiographic Report
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              You interpret the radiograph and type the report yourself using standardized university reporting sections:
            </p>
            <div className="space-y-2 text-xs text-white/80 pt-1">
              <div className="p-3 rounded-xl bg-background/60 border border-white/10">
                <strong className="text-teal-300">Clinical History Check:</strong> Re-verify referrer questions and key indications.
              </div>
              <div className="p-3 rounded-xl bg-background/60 border border-white/10">
                <strong className="text-teal-300">Technique & Technical Quality:</strong> Rotation, exposure, inspiration, anatomical coverage.
              </div>
              <div className="p-3 rounded-xl bg-background/60 border border-white/10">
                <strong className="text-teal-300">Findings & Terminology Assistant:</strong> Detailed anatomical observations with term suggestions.
              </div>
              <div className="p-3 rounded-xl bg-background/60 border border-white/10">
                <strong className="text-teal-300">Impression & Follow-Up:</strong> Primary diagnosis, differential considerations, and urgent alerts.
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="rounded-2xl border border-white/10 bg-background/90 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Report Workspace UI</span>
                <span className="text-[10px] text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                  Student Draft Active
                </span>
              </div>
              <div className="space-y-3 text-xs text-white/70">
                <div>
                  <span className="text-[11px] font-bold text-teal-400">Technique:</span>
                  <div className="mt-1 p-2 rounded bg-surface border border-white/10 text-white/90">
                    PA Chest X-ray. Well-inspired, erect, non-rotated.
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-teal-400">Findings:</span>
                  <div className="mt-1 p-2 rounded bg-surface border border-white/10 text-white/90">
                    Focal area of increased opacity in the right mid-zone with air bronchograms obscuring the right heart border...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 3 & 4: AI COACH & GOLD STANDARD
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              3. AI Coach Feedback & Side-by-Side Comparison
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Upon submission, your report is immediately evaluated against expert Gold Standard reports authored by senior radiologists and university clinical educators:
            </p>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li className="flex items-start gap-2 bg-background/50 p-2.5 rounded-xl border border-white/5">
                <CheckIcon className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Strengths & Accurate Observations:</strong> Highlights where your anatomical interpretation matched expert standards.
                </div>
              </li>
              <li className="flex items-start gap-2 bg-background/50 p-2.5 rounded-xl border border-white/5">
                <CheckIcon className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Missed Findings & Clinical Impact:</strong> Learn <em>why</em> missed subtle findings matter for patient care.
                </div>
              </li>
              <li className="flex items-start gap-2 bg-background/50 p-2.5 rounded-xl border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Accepted Terminology Suggestions:</strong> Replaces colloquial words with official radiographic terms.
                </div>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-teal-500/30 bg-surface p-5 shadow-2xl">
              <div className="flex justify-between items-center pb-3 border-b border-white/10 mb-3">
                <span className="text-xs font-bold text-white">Gold Standard Side-by-Side View</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                  Match Score: 86%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div className="p-2.5 rounded bg-background border border-white/10">
                  <p className="font-bold text-white mb-1">Your Submission:</p>
                  <p className="text-white/60">Blurs right heart border. Dark shadow right mid zone.</p>
                </div>
                <div className="p-2.5 rounded bg-teal-500/10 border border-teal-500/30">
                  <p className="font-bold text-teal-300 mb-1">Gold Standard:</p>
                  <p className="text-white/80">Positive silhouette sign. Focal RML consolidation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Comparison Table */}
      <div className="mt-16 bg-surface/90 rounded-3xl border border-white/10 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-white text-center">
          Coach Mode vs. Examiner Mode
        </h2>
        <p className="text-xs sm:text-sm text-white/60 text-center mt-1">
          Choose the learning environment that fits your study phase.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-xs text-white">
            <thead>
              <tr className="border-b border-white/10 text-white/50 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4 text-teal-300 bg-teal-500/10 rounded-t-xl">🎓 Coach Mode (Formative)</th>
                <th className="py-3 px-4 text-purple-300 bg-purple-500/10 rounded-t-xl">⚡ Examiner Mode (OSCE Timed)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr>
                <td className="py-3 px-4 font-bold">Target Phase</td>
                <td className="py-3 px-4 text-white/80 bg-teal-500/5">Initial learning & skill building</td>
                <td className="py-3 px-4 text-white/80 bg-purple-500/5">OSCE exam preparation & speed test</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">Time Pressure</td>
                <td className="py-3 px-4 text-white/80 bg-teal-500/5">Self-paced with no countdown</td>
                <td className="py-3 px-4 text-white/80 bg-purple-500/5">Strict 10-minute OSCE timer</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">Hints & Terminology Helper</td>
                <td className="py-3 px-4 text-emerald-400 bg-teal-500/5">Active in editor workspace</td>
                <td className="py-3 px-4 text-white/40 bg-purple-500/5">Disabled (Strict exam simulation)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">Assessment Breakdown</td>
                <td className="py-3 px-4 text-white/80 bg-teal-500/5">Detailed tips + terminology suggestions</td>
                <td className="py-3 px-4 text-white/80 bg-purple-500/5">Strict rubric point deductions</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">Gold Standard Access</td>
                <td className="py-3 px-4 text-emerald-400 bg-teal-500/5">Instant post-submission review</td>
                <td className="py-3 px-4 text-emerald-400 bg-purple-500/5">Revealed after exam submission</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 text-center">
        <Link
          href="/workspace/chest-case-01"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow-lg shadow-teal-500/20"
        >
          <RocketIcon className="h-4 w-4" />
          Launch Practice Workspace Now
        </Link>
      </div>
    </main>
  );
}
