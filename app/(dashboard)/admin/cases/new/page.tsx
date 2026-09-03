"use client";

import { useState } from "react";
import { CheckIcon, EyeIcon, FileTextIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function NewCaseBuilderPage() {
  const router = useRouter();
  const [title, setTitle] = useState("Lumbar Spine – Case 05: L4/L5 Spondylolisthesis");
  const [subtitle, setSubtitle] = useState("Low back pain & neurogenic claudication");
  const [modality, setModality] = useState("X-Ray");
  const [region, setRegion] = useState("Spine");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [clinicalHistory, setClinicalHistory] = useState(
    "52-year-old female presenting with 6-month history of mechanical low back pain exacerbated by extension and prolonged standing."
  );
  const [goldFindings, setGoldFindings] = useState(
    "Grade 1 anterior spondylolisthesis of L4 on L5 secondary to bilateral pars interarticularis defect (spondylolysis). Disc space loss at L4/L5 with endplate sclerosis."
  );
  const [goldImpression, setGoldImpression] = useState(
    "L4/L5 Grade 1 anterolisthesis with L4 pars defect. Flexion-extension stress radiographs recommended for dynamic stability evaluation."
  );
  const [acceptedTerms, setAcceptedTerms] = useState("Spondylolisthesis, Spondylolysis, Pars interarticularis, Disc space narrowing, Endplate sclerosis");

  const [published, setPublished] = useState(false);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    setPublished(true);
    setTimeout(() => {
      router.push("/admin/cases");
    }, 1200);
  };

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            Educator CMS &bull; Authoring Tool
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Create Radiographic Case & Rubric
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Set up DICOM metadata, Gold Standard report, and university evaluation rubrics.
          </p>
        </div>
        <Link
          href="/admin/cases"
          className="text-xs font-bold text-teal-300 hover:underline"
        >
          &larr; Back to Case CMS
        </Link>
      </div>

      {published && (
        <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-xs font-bold text-emerald-400 animate-fadeIn">
          ✓ Case successfully created and published to student library! Redirecting...
        </div>
      )}

      <form onSubmit={handlePublish} className="space-y-8">
        {/* Basic Case Information */}
        <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">
            1. General Case Details & Image Preview
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                  Case Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                  Subtitle / Clinical Indication Brief
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-teal-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                    Modality
                  </label>
                  <select
                    value={modality}
                    onChange={(e) => setModality(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 text-xs text-white outline-none focus:border-teal-400"
                  >
                    <option value="X-Ray">X-Ray (Plain Film)</option>
                    <option value="CT">CT Scan</option>
                    <option value="MRI">MRI</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                    Anatomical Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 text-xs text-white outline-none focus:border-teal-400"
                  >
                    <option value="Spine">Spine</option>
                    <option value="Chest">Chest</option>
                    <option value="Upper Extremity">Upper Extremity</option>
                    <option value="Lower Extremity">Lower Extremity</option>
                    <option value="Abdomen">Abdomen & Pelvis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                    Difficulty Level
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 text-xs text-white outline-none focus:border-teal-400"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="OSCE Exam Mode">OSCE Exam Mode</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Image Preview */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-teal-500/40 bg-black p-4 text-center relative aspect-square overflow-hidden">
              <Image
                src="/assets/xray_black.png"
                alt="Case Preview"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center p-3">
                <span className="text-xs font-bold text-teal-300">Sample DICOM Image Attached</span>
                <span className="text-[10px] text-white/50 mt-1">xray_lumbar_spine.dcm</span>
                <button
                  type="button"
                  className="mt-3 px-3 py-1 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold border border-teal-500/30"
                >
                  Change Image
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Clinical History Builder */}
        <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">
            2. Patient Demographics & Clinical History
          </h2>
          <textarea
            rows={3}
            value={clinicalHistory}
            onChange={(e) => setClinicalHistory(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-background p-3 text-xs text-white outline-none focus:border-teal-400 leading-relaxed"
            placeholder="Type clinical history narrative..."
          />
        </div>

        {/* Expert Gold Standard Report Editor */}
        <div className="rounded-3xl border border-teal-500/30 bg-teal-500/5 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white uppercase tracking-wider text-teal-300">
            3. Expert Gold Standard Report (Exemplar)
          </h2>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1">
              Gold Standard Findings
            </label>
            <textarea
              rows={4}
              value={goldFindings}
              onChange={(e) => setGoldFindings(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-background p-3 text-xs text-white outline-none focus:border-teal-400 leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1">
              Gold Standard Impression / Conclusion
            </label>
            <textarea
              rows={2}
              value={goldImpression}
              onChange={(e) => setGoldImpression(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-background p-3 text-xs text-white outline-none focus:border-teal-400 leading-relaxed"
            />
          </div>
        </div>

        {/* Accepted Terminology Tagger */}
        <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">
            4. Accepted Radiographic Terminology Dictionary
          </h2>
          <input
            type="text"
            value={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-teal-400"
            placeholder="Comma-separated accepted terms..."
          />
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          <Link
            href="/admin/cases"
            className="px-5 py-2.5 rounded-xl bg-surface-hover text-xs font-semibold text-white/70 border border-white/10 hover:text-white"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-400 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow-lg"
          >
            <RocketIcon className="h-4 w-4" />
            Publish Case to Student Library
          </button>
        </div>
      </form>
    </main>
  );
}
