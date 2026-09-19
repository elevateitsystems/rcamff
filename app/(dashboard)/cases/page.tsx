"use client";

import { useState } from "react";
import { demoCases, type CaseItem } from "@/lib/demo-data";
import { EyeIcon, FileTextIcon, RocketIcon, SearchIcon, ShieldCheckIcon, XIcon } from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export default function CasesLibraryPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedModality, setSelectedModality] = useState<string>("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [selectedProfession, setSelectedProfession] = useState<CaseItem["targetProfessions"][number] | "All">("All");
  const [selectedMode, setSelectedMode] = useState<"coach" | "examiner">("coach");
  const [activeModalCase, setActiveModalCase] = useState<CaseItem | null>(null);

  const searchQuery = searchParams.get("search") ?? "";

  const filteredCases = demoCases.filter((c) => {
    if (selectedModality !== "All" && c.modality !== selectedModality) return false;
    if (selectedRegion !== "All" && c.region !== selectedRegion) return false;
    if (selectedDifficulty !== "All" && c.difficulty !== selectedDifficulty) return false;
    if (
      selectedProfession !== "All" &&
      !c.targetProfessions.includes(selectedProfession)
    )
      return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!JSON.stringify(c).toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      {/* Header */}
      <div className="mb-4 flex flex-col justify-between gap-4 rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl sm:p-5 md:flex-row md:items-end">
        <div>
          <span className="rounded border border-brand-400/25 bg-brand-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-400">
            Radiographic Examination Library
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Case Selection
          </h1>
          <p className="mt-1 max-w-3xl text-xs leading-5 text-white/55">
            Choose a case, review its clinical context, then start your report in Coach or Examiner Mode.
          </p>
        </div>
        <div className="flex w-fit items-center gap-2 rounded-md border border-brand-400/25 bg-brand-400/10 px-3 py-2 text-[10px] font-bold text-brand-300">
          <ShieldCheckIcon className="h-4 w-4 text-brand-400" />
          <span>{filteredCases.length} Cases Available</span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mb-4 space-y-4 rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-brand-400/20 bg-brand-400/[0.06] p-3">
          <div><p className="text-xs font-bold text-white">Report mode</p><p className="mt-0.5 text-[10px] text-white/45">Coach provides guidance; Examiner simulates assessment conditions.</p></div>
          <div className="flex rounded-lg border border-white/10 bg-background/60 p-1">
            {(["coach", "examiner"] as const).map((mode) => <button key={mode} type="button" onClick={() => setSelectedMode(mode)} className={`rounded-md px-3 py-2 text-[10px] font-bold capitalize ${selectedMode === mode ? "bg-brand-400 text-slate-950" : "text-white/55 hover:text-white"}`}>{mode} Mode</button>)}
          </div>
        </div>
        {/* Search Input */}
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => router.replace(`/cases?search=${encodeURIComponent(e.target.value)}`)}
            placeholder="Search by pathology (e.g. fracture, pneumonia), title, or clinical history..."
            className="w-full rounded-md border border-white/10 bg-background/70 py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/35 outline-none transition focus:border-brand-400/50"
          />
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Region */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1">
              Body Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-background py-2 px-2.5 text-xs text-white outline-none transition focus:border-brand-400"
            >
              <option value="All">All Regions</option>
              <option value="Chest">Chest</option>
              <option value="Spine">Spine</option>
              <option value="Upper Extremity">Upper Extremity</option>
              <option value="Lower Extremity">Lower Extremity</option>
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1">
              Difficulty / Mode
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-background py-2 px-2.5 text-xs text-white outline-none transition focus:border-brand-400"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="OSCE Exam Mode">OSCE Exam Mode</option>
            </select>
          </div>

          {/* Profession */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1">
              Target Profession
            </label>
            <select
              value={selectedProfession}
              onChange={(e) => setSelectedProfession(e.target.value as CaseItem["targetProfessions"][number] | "All")}
              className="w-full rounded-md border border-white/10 bg-background py-2 px-2.5 text-xs text-white outline-none transition focus:border-brand-400"
            >
              <option value="All">All Professions</option>
              <option value="Radiography">Radiography</option>
              <option value="Chiropractic">Chiropractic</option>
              <option value="Podiatry">Podiatry</option>
              <option value="Medical">Medical Student</option>
            </select>
          </div>

          {/* Modality */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1">
              Modality
            </label>
            <select
              value={selectedModality}
              onChange={(e) => setSelectedModality(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-background py-2 px-2.5 text-xs text-white outline-none transition focus:border-brand-400"
            >
              <option value="All">All Modalities</option>
              <option value="X-Ray">X-Ray (Plain Film)</option>
              <option value="CT">CT Scan (Preview)</option>
              <option value="MRI">MRI (Preview)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Case Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredCases.map((c) => (
          <div
            key={c.id}
            className="group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.09] bg-[#0d1316] shadow-xl transition hover:border-brand-400/40"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <Image
                  src={c.imageUrl}
                  alt={c.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-950 bg-brand-400 px-2 py-0.5 rounded">
                    {c.modality}
                  </span>
                  <span className="text-[10px] font-bold text-white bg-slate-950/80 px-2 py-0.5 rounded border border-white/10">
                    {c.region}
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 text-[10px] font-bold text-emerald-300 bg-slate-950/90 px-2 py-0.5 rounded border border-emerald-500/30">
                  {c.difficulty}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-brand-300">
                    {c.title}
                  </h3>
                </div>
                <p className="text-[10px] font-medium text-brand-400">{c.subtitle}</p>
                <p className="mt-3 line-clamp-2 text-[11px] leading-5 text-white/55">
                  {c.patient.clinicalHistory}
                </p>

                <div className="mt-4 flex items-center justify-between text-[11px] text-white/40 pt-3 border-t border-white/5">
                  <span>~{c.averageCompletionMinutes} mins completion</span>
                  <span>{c.viewsAvailable.join(", ")}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 p-4 pt-0">
              <button
                onClick={() => setActiveModalCase(c)}
                className="inline-flex items-center justify-center gap-1 rounded-md border border-white/10 bg-background/70 px-3 py-2 text-[10px] font-semibold text-white transition-colors hover:border-white/20"
                title="Preview Case Details"
              >
                <EyeIcon className="h-3.5 w-3.5 text-brand-300" />
                Preview
              </button>
              <Link
                href={`/workspace/${c.id}?mode=${selectedMode}`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-brand-500 px-3 py-2 text-[10px] font-bold text-slate-950 shadow transition-colors hover:bg-brand-400"
              >
                <FileTextIcon className="h-3.5 w-3.5" />
                Start Report
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Case Preview Modal */}
      {activeModalCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-surface p-6 shadow-2xl overflow-hidden">
            <button
              onClick={() => setActiveModalCase(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <XIcon className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold text-slate-950 bg-brand-400 px-2 py-0.5 rounded">
                {activeModalCase.modality}
              </span>
              <span className="text-[10px] font-bold text-white bg-slate-950/80 px-2 py-0.5 rounded border border-white/10">
                {activeModalCase.region}
              </span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                {activeModalCase.difficulty}
              </span>
            </div>

            <h2 className="text-xl font-bold text-white">{activeModalCase.title}</h2>
            <p className="text-xs text-brand-300 font-semibold mt-0.5">{activeModalCase.subtitle}</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black border border-white/10">
                <Image
                  src={activeModalCase.imageUrl}
                  alt={activeModalCase.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-3 text-xs text-white/70">
                <div className="p-3 rounded-xl bg-background border border-white/10">
                  <p className="font-bold text-white mb-1">Patient Clinical History:</p>
                  <p className="text-white/60 text-[11px] leading-relaxed">
                    {activeModalCase.patient.clinicalHistory}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-background border border-white/10">
                  <p className="font-bold text-white mb-1">Referral Indication:</p>
                  <p className="text-white/60 text-[11px] leading-relaxed">
                    {activeModalCase.patient.indication}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-white text-[11px] mb-1">Gold Standard Author:</p>
                  <p className="text-brand-300 text-[11px]">
                    {activeModalCase.goldStandard.author}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => setActiveModalCase(null)}
                className="px-4 py-2 rounded-xl bg-surface-hover text-xs font-semibold text-white border border-white/10 hover:bg-white/10"
              >
                Close Preview
              </button>
              <Link
                href={`/workspace/${activeModalCase.id}?mode=${selectedMode}`}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-brand-400 text-xs font-bold text-slate-950 hover:bg-brand-300 shadow"
              >
                <RocketIcon className="h-4 w-4" />
                Start Report
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
