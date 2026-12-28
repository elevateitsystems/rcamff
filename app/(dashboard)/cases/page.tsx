"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, RotateCcw, Search, SearchX } from "lucide-react";
import { useRegions } from "@/lib/store/regions";
import { difficulties, type BodyRegion, type CaseType, type Difficulty } from "@/lib/demo-data";
import { caseLocked } from "@/lib/entitlements";
import { bestScoreFor } from "@/lib/progress";
import { useEntitlements } from "@/lib/store/account";
import { usePublished, usePublishedQuery } from "@/lib/store/content";
import { useDrafts, useReports } from "@/lib/store/reports";
import { useSessionUser } from "@/app/components/SessionProvider";
import { CaseCard } from "@/app/components/ui/CaseCard";
import { EmptyState, PageHeader, buttonStyles } from "@/app/components/ui/Primitives";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

type Filter<T> = T | "All";
type Availability = "All" | "available" | "free" | "locked";
type Status = "All" | "new" | "completed" | "draft";
type Sort = "recommended" | "difficulty" | "region" | "time";

const difficultyOrder: Record<Difficulty, number> = { Beginner: 0, Intermediate: 1, Advanced: 2 };
const selectClass = "h-10 w-full rounded-lg border border-border-subtle bg-background px-3 text-xs text-white outline-none transition focus:border-brand-400";
const labelClass = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-white/45";

function CaseLibrary() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const user = useSessionUser();
  const casesQuery = usePublishedQuery("cases");
  const cases = usePublished("cases");
  const reports = useReports(user.id);
  const drafts = useDrafts(user.id);
  const entitlements = useEntitlements(user);
  const [region, setRegion] = useState<Filter<BodyRegion>>(() => searchParams.get("region") ?? "All");
  // Links may be lower case (older bookmarks): "knee" finds "Knee".
  const sameRegion = (name: string) => name.toLowerCase() === region.toLowerCase();
  // Only regions that have a case, in the order of GET /regions.
  const regionOptions = useRegions().map((item) => item.region).filter((name) => cases.some((item) => item.region === name));
  const [difficulty, setDifficulty] = useState<Filter<Difficulty>>("All");
  const [caseType, setCaseType] = useState<Filter<CaseType>>("All");
  const [availability, setAvailability] = useState<Availability>(searchParams.get("access") === "free" ? "free" : "All");
  const [status, setStatus] = useState<Status>("All");
  const [sort, setSort] = useState<Sort>("recommended");
  const [query, setQuery] = useState(searchParams.get("search") ?? "");

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    const matches = cases.filter((item) => {
      const locked = caseLocked(entitlements, item);
      const completed = bestScoreFor(reports, item.id) >= 0;
      const hasDraft = drafts.some((draft) => draft.caseId === item.id);
      if (region !== "All" && item.region.toLowerCase() !== region.toLowerCase()) return false;
      if (difficulty !== "All" && item.difficulty !== difficulty) return false;
      if (caseType !== "All" && item.caseType !== caseType) return false;
      if (availability === "available" && locked) return false;
      if (availability === "free" && item.access !== "free") return false;
      if (availability === "locked" && !locked) return false;
      if (status === "new" && completed) return false;
      if (status === "completed" && !completed) return false;
      if (status === "draft" && !hasDraft) return false;
      if (text && !`${item.code} ${item.title} ${item.subtitle} ${item.region} ${item.examination} ${item.patient.clinicalHistory}`.toLowerCase().includes(text)) return false;
      return true;
    });
    if (sort === "difficulty") return [...matches].sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
    if (sort === "region") return [...matches].sort((a, b) => a.region.localeCompare(b.region));
    if (sort === "time") return [...matches].sort((a, b) => a.averageCompletionMinutes - b.averageCompletionMinutes);
    // Recommended: cases you can open first, then not-yet-attempted, then lowest best score.
    return [...matches].sort((a, b) => Number(caseLocked(entitlements, a)) - Number(caseLocked(entitlements, b)) || bestScoreFor(reports, a.id) - bestScoreFor(reports, b.id));
  }, [availability, caseType, cases, difficulty, drafts, entitlements, query, region, reports, sort, status]);

  const activeFilters = [region, difficulty, caseType, availability, status].filter((value) => value !== "All").length + (query.trim() ? 1 : 0);
  const clearFilters = () => {
    setRegion("All"); setDifficulty("All"); setCaseType("All"); setAvailability("All"); setStatus("All"); setQuery("");
    if (searchParams.toString()) router.replace("/cases");
  };
  const lockedCount = cases.filter((item) => caseLocked(entitlements, item)).length;

  return (
    <main className="mx-auto w-full max-w-[1480px] space-y-4 px-3 py-4 text-white sm:px-5 sm:py-6 lg:px-6">
      <PageHeader
        eyebrow="Radiographic case library"
        title="Case Library"
        description="Browse cases by body region, difficulty and case type. Previewing a case is free and never uses an Examiner attempt."
        actions={<div className="rounded-xl border border-brand-400/25 bg-brand-400/10 px-4 py-2.5 text-right"><p className="text-sm font-bold">{cases.length} cases</p><p className="text-[11px] text-white/55">{new Set(reports.map((report) => report.caseId)).size} completed · {entitlements.fullLibrary ? "full library unlocked" : `${lockedCount} need a pass`}</p></div>}
      />

      {!entitlements.fullLibrary && (
        <div className="flex flex-col gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-emerald-50/85"><b className="text-emerald-200">Free Access:</b> the Elbow (WXR-ELB-001) and Knee (WXR-KNE-002) cases include the complete reporting and feedback workflow. Other cases can be previewed and unlock with a pass.</p>
          <Link href="/pricing" className={`${buttonStyles.secondary} shrink-0`}><Lock className="h-3.5 w-3.5" /> View passes</Link>
        </div>
      )}

      <section className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5" aria-label="Case filters">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold">Refine your practice</h2>
            <p className="text-[11px] text-white/50">{activeFilters ? `${activeFilters} filter${activeFilters === 1 ? "" : "s"} applied` : "Combine filters to find the right case."}</p>
          </div>
          <button type="button" onClick={clearFilters} disabled={!activeFilters} className={`${buttonStyles.ghost} disabled:opacity-40`}><RotateCcw className="h-3.5 w-3.5" /> Clear filters</button>
        </div>
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by case ID, region, examination or clinical history…" aria-label="Search cases" className="h-10 w-full rounded-lg border border-border-subtle bg-background pl-10 pr-4 text-xs text-white placeholder-white/35 outline-none transition focus:border-brand-400" />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          <label><span className={labelClass}>Body region</span><select value={regionOptions.find(sameRegion) ?? "All"} onChange={(event) => setRegion(event.target.value as Filter<BodyRegion>)} className={selectClass}><option value="All">All regions</option>{regionOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className={labelClass}>Difficulty</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Filter<Difficulty>)} className={selectClass}><option value="All">All levels</option>{difficulties.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className={labelClass}>Case type</span><select value={caseType} onChange={(event) => setCaseType(event.target.value as Filter<CaseType>)} className={selectClass}><option value="All">Single view & series</option><option value="single">Single view</option><option value="series">Image series</option></select></label>
          <label><span className={labelClass}>Access</span><select value={availability} onChange={(event) => setAvailability(event.target.value as Availability)} className={selectClass}><option value="All">All cases</option><option value="available">Available to me</option><option value="free">Free cases</option><option value="locked">Needs a pass</option></select></label>
          <label><span className={labelClass}>My status</span><select value={status} onChange={(event) => setStatus(event.target.value as Status)} className={selectClass}><option value="All">Any status</option><option value="new">Not yet attempted</option><option value="completed">Completed</option><option value="draft">Draft in progress</option></select></label>
          <label><span className={labelClass}>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className={selectClass}><option value="recommended">Recommended</option><option value="difficulty">Difficulty</option><option value="region">Body region</option><option value="time">Shortest first</option></select></label>
        </div>
      </section>

      <p className="px-1 text-xs text-white/65" aria-live="polite"><b className="text-brand-400">{filtered.length} case{filtered.length === 1 ? "" : "s"}</b> match your selection</p>

      {casesQuery.loading || (!entitlements.ready && !casesQuery.error) ? (
        <BrandLoader label="Loading the case library" />
      ) : casesQuery.error && !casesQuery.data ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-500/10 px-6 py-8 text-center text-sm text-red-100">We couldn&apos;t load the case library. <button type="button" onClick={() => casesQuery.refetch()} className="font-semibold underline">Try again</button></p>
      ) : filtered.length === 0 ? (
        <EmptyState icon={SearchX} title="No cases match these filters" description="Try removing a filter or searching for a different body region." action={<button type="button" onClick={clearFilters} className={buttonStyles.primary}>Clear filters</button>} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => <CaseCard key={item.id} caseItem={item} locked={caseLocked(entitlements, item)} bestScore={bestScoreFor(reports, item.id)} hasDraft={drafts.some((draft) => draft.caseId === item.id)} />)}
        </div>
      )}
    </main>
  );
}

// Remount when the URL filters change (e.g. a sidebar search or a dashboard region shortcut).
function KeyedCaseLibrary() {
  return <CaseLibrary key={useSearchParams().toString()} />;
}

export default function CasesLibraryPage() {
  return <Suspense fallback={null}><KeyedCaseLibrary /></Suspense>;
}
