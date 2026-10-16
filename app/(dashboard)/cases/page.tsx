"use client";

import { useState } from "react";
import { demoCases, type CaseItem } from "@/lib/demo-data";
import { EyeIcon, FileTextIcon, RocketIcon, SearchIcon, XIcon } from "@/app/components/icons";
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
    <main className="case-library-page mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      {/* Header */}
      <div className="mb-4 flex flex-col justify-between gap-4 rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl md:flex-row md:items-center">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">
            Radiographic Examination Library
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Case Selection
          </h1>
          <p className="mt-1 max-w-xl text-xs leading-5 text-white/55">
            Choose what you want to practise, then select a case to begin.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-brand-300 italic leading-tight">&ldquo;Deliberate practice today.</p>
            <p className="text-sm font-semibold text-brand-300 italic leading-tight">Confident reporting tomorrow.&rdquo;</p>
            <div className="mt-1 h-0.5 w-16 bg-brand-400 ml-auto rounded" />
          </div>
          <div className="flex items-center gap-2 rounded-md border border-brand-400/25 bg-brand-400/10 px-4 py-3 text-[11px] font-bold text-brand-300">
            <svg className="h-5 w-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <div>
              <p className="text-base font-extrabold text-white">{filteredCases.length} Cases Available</p>
              <p className="text-[10px] text-white/50 font-normal">Across all body regions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mb-4 rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl sm:p-5">
        {/* Filter Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <div>
              <p className="text-sm font-bold text-white">Refine Your Practice</p>
              <p className="text-[10px] text-white/45">Use the filters below to find the perfect case. You can change these at any time.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedRegion("All");
              setSelectedDifficulty("All");
              setSelectedProfession("All");
              setSelectedModality("All");
              setSelectedMode("coach");
            }}
            className="text-[10px] font-semibold text-brand-400 hover:text-brand-300 transition"
          >
            ↺ Clear All Filters
          </button>
        </div>

        {/* Filter Pills - 4 columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
          {/* Body Region */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">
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
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">
              Difficulty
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

          {/* Case Type / Profession */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">
              Case Type
            </label>
            <select
              value={selectedProfession}
              onChange={(e) => setSelectedProfession(e.target.value as CaseItem["targetProfessions"][number] | "All")}
              className="w-full rounded-md border border-white/10 bg-background py-2 px-2.5 text-xs text-white outline-none transition focus:border-brand-400"
            >
              <option value="All">All Case Types</option>
              <option value="Radiography">Radiography</option>
              <option value="Chiropractic">Chiropractic</option>
              <option value="Podiatry">Podiatry</option>
              <option value="Medical">Medical Student</option>
            </select>
          </div>

          {/* Mode */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">
              Mode
            </label>
            <select
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value as "coach" | "examiner")}
              className="w-full rounded-md border border-white/10 bg-background py-2 px-2.5 text-xs text-white outline-none transition focus:border-brand-400"
            >
              <option value="coach">Coach Mode — Unlimited practice</option>
              <option value="examiner">Examiner Mode — Assessment conditions</option>
            </select>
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
      </div>

      {/* Results header */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-white/70">
          <span className="font-bold text-brand-400">{filteredCases.length} cases</span> match your selection
        </p>
        <div className="flex items-center gap-2 text-xs text-white/50">
          <span>Sort by</span>
          <select className="bg-background border border-white/10 rounded px-2 py-1 text-xs text-white outline-none">
            <option>Recommended</option>
            <option>Difficulty</option>
            <option>Region</option>
          </select>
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
