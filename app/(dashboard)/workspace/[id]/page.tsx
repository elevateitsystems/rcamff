"use client";

import { useState, use } from "react";
import { demoCases, type CaseItem } from "@/lib/demo-data";
import {
  BrainIcon,
  EyeIcon,
  FileTextIcon,
  RefreshCwIcon,
  RocketIcon,
  ShieldCheckIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function WorkspacePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mode?: string }>;
}) {
  const resolvedParams = use(params);
  const resolvedSearchParams = use(searchParams);
  const router = useRouter();
  const caseId = resolvedParams.id || "chest-case-01";
  const caseData: CaseItem = demoCases.find((c) => c.id === caseId) || demoCases[0];

  const [activeTab, setActiveTab] = useState<"viewer" | "history">("viewer");
  const [activeViewIndex, setActiveViewIndex] = useState<number>(0);
  const [mode, setMode] = useState<"Coach" | "Examiner">(
    resolvedSearchParams.mode === "examiner" ? "Examiner" : "Coach",
  );

  // Interactive DICOM Viewer Controls
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [invert, setInvert] = useState<boolean>(false);
  const [contrast, setContrast] = useState<number>(100);
  const [brightness, setBrightness] = useState<number>(100);
  const [windowPreset, setWindowPreset] = useState<"default" | "bone" | "soft" | "lung">("default");
  const [gridOverlay, setGridOverlay] = useState<boolean>(false);

  // Student Report Input Form State
  const [aabcsInputs, setAabcsInputs] = useState({
    alignment: "Trachea is central. Cardiomediastinal contours are maintained.",
    adequacy: "Posteroanterior chest radiograph. Well-inspired, erect, non-rotated and adequately exposed.",
    bones: "No acute osseous abnormality is identified.",
    cartilage: "Visible joint spaces and costal cartilage outlines are maintained.",
    softTissues: "Focal right mid-zone opacity with subtle air bronchograms obscures the right heart border. Left lung and pleural spaces are clear.",
  });
  const [impressionInput, setImpressionInput] = useState(
    "Right middle lobe consolidation, highly consistent with acute bacterial lobar pneumonia. No pleural effusion or pneumothorax."
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetViewerControls = () => {
    setZoomLevel(100);
    setInvert(false);
    setContrast(100);
    setBrightness(100);
    setWindowPreset("default");
    setGridOverlay(false);
  };

  const handleApplyPreset = (preset: "default" | "bone" | "soft" | "lung") => {
    setWindowPreset(preset);
    if (preset === "bone") {
      setContrast(140);
      setBrightness(90);
    } else if (preset === "lung") {
      setContrast(120);
      setBrightness(110);
    } else if (preset === "soft") {
      setContrast(90);
      setBrightness(105);
    } else {
      setContrast(100);
      setBrightness(100);
    }
  };

  const handleInsertTerm = (term: string) => {
    setAabcsInputs((previous) => ({
      ...previous,
      softTissues: `${previous.softTissues} ${term}`,
    }));
  };

  const handleSubmitReport = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      router.push(`/workspace/${caseData.id}/feedback`);
    }, 500);
  };

  return (
    <main className="flex h-[calc(100vh-4rem)] flex-col bg-background text-white overflow-hidden">
      {/* Top Header Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-surface/95 px-4 sm:px-6 shadow-md z-20">
        <div className="flex items-center gap-3">
          <Link
            href="/cases"
            className="rounded-lg bg-white/5 p-1.5 text-xs text-white/70 hover:bg-white/10 hover:text-white"
            title="Back to Case Library"
          >
            &larr; Cases
          </Link>
          <div>
            <h1 className="text-sm font-bold text-white flex items-center gap-2">
              {caseData.title}
              <span className="text-[10px] font-bold text-slate-950 bg-teal-400 px-2 py-0.5 rounded">
                {caseData.modality}
              </span>
            </h1>
            <p className="text-[10px] text-white/50">
              Patient: {caseData.patient.age}Y {caseData.patient.gender} &bull; Exam Date: {caseData.patient.examDate}
            </p>
          </div>
        </div>

        {/* Mode Switcher & Actions */}
        <div className="flex items-center gap-3">
          {/* Mode Switcher */}
          <div className="flex items-center rounded-xl bg-background border border-white/10 p-1 text-xs">
            <button
              onClick={() => setMode("Coach")}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                mode === "Coach"
                  ? "bg-teal-500 text-slate-950 shadow"
                  : "text-white/60 hover:text-white"
              }`}
            >
              🎓 Coach Mode
            </button>
            <button
              onClick={() => setMode("Examiner")}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                mode === "Examiner"
                  ? "bg-purple-500 text-white shadow"
                  : "text-white/60 hover:text-white"
              }`}
            >
              ⚡ Examiner (OSCE)
            </button>
          </div>

          {mode === "Examiner" && (
            <div className="flex items-center gap-1.5 rounded-lg bg-purple-500/10 px-2.5 py-1 border border-purple-500/20 text-purple-300 text-xs font-bold">
              <span>⏱️ 09:42</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Dual-Pane Workspace */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Pane: Interactive DICOM Viewer & Clinical History */}
        <div className="lg:col-span-6 flex flex-col border-r border-white/10 bg-slate-950/90 relative">
          {/* Tabs */}
          <div className="flex h-10 shrink-0 border-b border-white/10 bg-surface/80 px-3">
            <button
              onClick={() => setActiveTab("viewer")}
              className={`flex items-center gap-2 border-b-2 px-4 text-xs font-bold transition-colors ${
                activeTab === "viewer"
                  ? "border-teal-400 text-teal-300"
                  : "border-transparent text-white/50 hover:text-white"
              }`}
            >
              <EyeIcon className="h-3.5 w-3.5" />
              DICOM Image Viewer
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-2 border-b-2 px-4 text-xs font-bold transition-colors ${
                activeTab === "history"
                  ? "border-teal-400 text-teal-300"
                  : "border-transparent text-white/50 hover:text-white"
              }`}
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              Patient Clinical History
            </button>
          </div>

          {/* Viewer Content */}
          {activeTab === "viewer" ? (
            <div className="flex flex-1 flex-col overflow-hidden relative">
              {/* Image Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-surface/90 px-3 py-2 text-xs">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(z + 25, 250))}
                    className="p-1.5 rounded bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                    title="Zoom In"
                  >
                    <ZoomInIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(z - 25, 50))}
                    className="p-1.5 rounded bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                    title="Zoom Out"
                  >
                    <ZoomOutIcon className="h-4 w-4" />
                  </button>
                  <span className="text-[11px] font-semibold text-teal-300 px-1">{zoomLevel}%</span>
                  <button
                    onClick={() => setInvert(!invert)}
                    className={`px-2 py-1 rounded text-[11px] font-bold border transition-colors ${
                      invert
                        ? "bg-teal-400 text-slate-950 border-teal-400"
                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    Invert (B/W)
                  </button>
                  <button
                    onClick={() => setGridOverlay(!gridOverlay)}
                    className={`px-2 py-1 rounded text-[11px] font-bold border transition-colors ${
                      gridOverlay
                        ? "bg-teal-400 text-slate-950 border-teal-400"
                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    Grid Ruler
                  </button>
                </div>

                {/* Preset Filters */}
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-white/40 uppercase font-bold">Presets:</span>
                  <button
                    onClick={() => handleApplyPreset("default")}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      windowPreset === "default" ? "bg-teal-500/20 text-teal-300 border border-teal-500/40" : "text-white/50"
                    }`}
                  >
                    Default
                  </button>
                  <button
                    onClick={() => handleApplyPreset("bone")}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      windowPreset === "bone" ? "bg-teal-500/20 text-teal-300 border border-teal-500/40" : "text-white/50"
                    }`}
                  >
                    Bone
                  </button>
                  <button
                    onClick={() => handleApplyPreset("lung")}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      windowPreset === "lung" ? "bg-teal-500/20 text-teal-300 border border-teal-500/40" : "text-white/50"
                    }`}
                  >
                    Lung
                  </button>
                  <button
                    onClick={resetViewerControls}
                    className="p-1 text-white/40 hover:text-white"
                    title="Reset All Viewer Controls"
                  >
                    <RefreshCwIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Radiographic Canvas Container */}
              <div className="relative flex-1 overflow-hidden bg-black flex items-center justify-center">
                <div
                  className="relative transition-transform duration-150 ease-out"
                  style={{
                    transform: `scale(${zoomLevel / 100})`,
                    filter: `${invert ? "invert(100%)" : ""} contrast(${contrast}%) brightness(${brightness}%)`,
                  }}
                >
                  <div className="relative w-[480px] h-[480px]">
                    <Image
                      src={caseData.imageUrl}
                      alt={caseData.title}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                {/* Grid Overlay Ruler */}
                {gridOverlay && (
                  <div className="absolute inset-0 pointer-events-none grid grid-cols-6 grid-rows-6 border border-teal-500/30">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div key={i} className="border border-teal-500/15"></div>
                    ))}
                  </div>
                )}

                {/* Anatomical Marker Overlay */}
                <div className="absolute top-4 right-4 bg-black/80 px-3 py-1 rounded border border-white/20 font-black text-xl text-white">
                  R
                </div>

                <div className="absolute bottom-4 left-4 bg-slate-950/80 px-3 py-1 rounded border border-white/10 text-[11px] text-white/70">
                  {caseData.viewsAvailable[activeViewIndex] || "PA View"} &bull; DICOM Standard
                </div>
              </div>

              {/* Multi-view Selector */}
              {caseData.viewsAvailable.length > 1 && (
                <div className="flex items-center gap-2 border-t border-white/10 bg-surface/90 px-3 py-2 text-xs">
                  <span className="text-[10px] font-bold uppercase text-white/40">Select View:</span>
                  {caseData.viewsAvailable.map((v, idx) => (
                    <button
                      key={v}
                      onClick={() => setActiveViewIndex(idx)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        activeViewIndex === idx
                          ? "bg-teal-500 text-slate-950 font-bold"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Patient Clinical History Tab */
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-white/80">
              <div className="rounded-2xl border border-white/10 bg-surface p-5 space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-teal-400">
                  Patient Demographics
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-white/40 block">Age / Gender:</span>
                    <strong className="text-white">{caseData.patient.age} Years, {caseData.patient.gender}</strong>
                  </div>
                  <div>
                    <span className="text-white/40 block">Examination Date:</span>
                    <strong className="text-white">{caseData.patient.examDate}</strong>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-surface p-5 space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-teal-400">
                  Clinical Narrative & Presenting History
                </h3>
                <p className="text-white/80 leading-relaxed text-xs">
                  {caseData.patient.clinicalHistory}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-surface p-5 space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-teal-400">
                  Referral Indication & Practitioner
                </h3>
                <p className="text-white/80 leading-relaxed text-xs">
                  <strong>Indication:</strong> {caseData.patient.indication}
                </p>
                <p className="text-white/50 text-[11px] pt-1">
                  Referrer: {caseData.patient.referrer}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Pane: Student Structured Report Input Editor */}
        <div className="lg:col-span-6 flex flex-col bg-surface/90 overflow-y-auto p-5 sm:p-6 justify-between space-y-6">
          <div className="space-y-5">
            {/* Coach Mode Banner */}
            {mode === "Coach" ? (
              <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <BrainIcon className="h-4 w-4 text-teal-400 shrink-0" />
                  <span className="text-white/80 font-medium">
                    <strong className="text-teal-300">Coach Assistant Active:</strong> Instant terminology helper enabled.
                  </span>
                </div>
                <span className="text-[10px] font-bold text-teal-400 bg-teal-500/20 px-2 py-0.5 rounded">
                  Formative Mode
                </span>
              </div>
            ) : (
              <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-3.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-4 w-4 text-purple-400 shrink-0" />
                  <span className="text-white/80 font-medium">
                    <strong className="text-purple-300">OSCE Examiner Simulation:</strong> Timed grading with strict rubrics.
                  </span>
                </div>
                <span className="text-[10px] font-bold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded">
                  Exam Mode
                </span>
              </div>
            )}

            {/* AABCS structured report */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-teal-400">
                  1. Structured AABCS Findings
                </label>
                {mode === "Coach" && (
                  <span className="text-[10px] text-white/40">Quick-insert terminology below</span>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {([
                  ["alignment", "A — Alignment"],
                  ["adequacy", "A — Adequacy / Image Quality"],
                  ["bones", "B — Bones"],
                  ["cartilage", "C — Cartilage / Joints"],
                  ["softTissues", "S — Soft Tissues / Other Findings"],
                ] as const).map(([key, label]) => (
                  <label key={key} className={key === "softTissues" ? "sm:col-span-2" : ""}>
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/55">{label}</span>
                    <textarea
                      rows={key === "softTissues" ? 3 : 2}
                      value={aabcsInputs[key]}
                      onChange={(event) => setAabcsInputs((previous) => ({ ...previous, [key]: event.target.value }))}
                      className="w-full rounded-xl border border-white/10 bg-background p-3 text-xs leading-relaxed text-white placeholder-white/40 transition-colors focus:border-teal-400 focus:outline-none"
                      placeholder={`Enter ${label.slice(4).toLowerCase()} findings...`}
                    />
                  </label>
                ))}
              </div>

              {/* Terminology Assistant Chips */}
              {mode === "Coach" && (
                <div className="mt-2.5 space-y-1">
                  <p className="text-[10px] font-bold text-white/40 uppercase">Suggested Terminology Quick-Insert:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {caseData.acceptedTerminology.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleInsertTerm(term)}
                        className="text-[10px] font-semibold text-teal-300 bg-teal-500/10 hover:bg-teal-500/20 px-2 py-0.5 rounded border border-teal-500/20 transition-colors"
                      >
                        + {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Impression / Conclusion Section */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-teal-400 mb-1.5">
                2. Clinical Impression
              </label>
              <textarea
                rows={3}
                value={impressionInput}
                onChange={(e) => setImpressionInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-background p-3 text-xs text-white placeholder-white/40 focus:border-teal-400 focus:outline-none transition-colors"
                placeholder="Primary diagnosis, secondary findings, and recommended clinical management..."
              />
            </div>
          </div>

          {/* Action Bar */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              className="px-4 py-2.5 rounded-xl bg-surface-hover text-xs font-semibold text-white/70 border border-white/10 hover:text-white"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={handleSubmitReport}
              disabled={isSubmitting}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 py-3 text-xs font-bold text-slate-950 hover:from-teal-400 hover:to-emerald-400 transition-all shadow-lg shadow-teal-500/20"
            >
              {isSubmitting ? (
                <span>Evaluating Report...</span>
              ) : (
                <>
                  <RocketIcon className="h-4 w-4" />
                  Submit Report for AI Assessment
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
