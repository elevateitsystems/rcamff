"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ClipboardCheck, Download, FileText, HeartHandshake, Search, SearchX, ShieldCheck, Sparkles, X } from "lucide-react";
import { recordLearning } from "@/lib/store/learning";
import { toolkitCategories, type ToolkitCategory, type ToolkitResource } from "@/lib/content/toolkit";
import { usePublishedQuery } from "@/lib/store/content";
import { apiUrl } from "@/lib/api/config";
import { toast } from "./ui/Toast";
import { useOptionalSessionUser } from "./SessionProvider";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

type Filter = "All" | ToolkitCategory;

/** One checklist = one PDF supplied by the client. The app only links to the file; it never edits it. */
function ResourceCard({ resource, onDownload }: { resource: ToolkitResource; onDownload: (resource: ToolkitResource) => void }) {
  const ready = resource.pdfStatus === "ready";
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-background transition-colors hover:border-brand-400">
      <div className="relative flex h-28 items-center justify-center overflow-hidden bg-surface">
        {resource.thumbnail ? (
          <Image src={resource.thumbnail} alt={`${resource.title} preview`} fill sizes="(max-width: 640px) 100vw, 320px" unoptimized={/^https?:/.test(resource.thumbnail)} className="object-cover object-left" />
        ) : (
          <div className="flex flex-col items-center gap-1.5 text-brand-400" aria-hidden="true"><FileText className="h-9 w-9" strokeWidth={1.5} /><span className="text-[10px] font-bold tracking-[0.2em]">PDF</span></div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-bold leading-5">{resource.title}</h3>
        <p className="mt-1.5 text-xs text-white/60">Category: <span className="font-semibold text-brand-300">{resource.category}</span></p>
        <div className="mt-auto pt-4">
          <a
            href={ready ? apiUrl(`/toolkit/${encodeURIComponent(resource.id)}/download`) : resource.pdf}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => {
              // Until the client's PDF has been added, explain instead of opening a missing file.
              if (!ready) event.preventDefault();
              onDownload(resource);
            }}
            aria-label={`Download PDF: ${resource.title}`}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-500 px-4 py-2.5 text-xs font-bold text-background transition-colors hover:brightness-110"
          ><Download className="h-3.5 w-3.5" /> Download PDF</a>
        </div>
      </div>
    </article>
  );
}

export function ReportingToolkitPage() {
  const resourcesQuery = usePublishedQuery("toolkit");
  const resources = useMemo(() => resourcesQuery.data ?? [], [resourcesQuery.data]);
  const user = useOptionalSessionUser();
  const signedIn = !!user;
  const practiceHref = signedIn ? "/cases" : "/signup";
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase();
    return resources.filter((item) => (filter === "All" || item.category === filter) && (!search || `${item.title} ${item.category}`.toLowerCase().includes(search)));
  }, [filter, query, resources]);
  // Matching checklists grouped under their category headings, in the order the categories are listed.
  const groups = useMemo(() => toolkitCategories.map((category) => ({ category, items: visible.filter((item) => item.category === category) })).filter((group) => group.items.length > 0), [visible]);
  const counts = useMemo(() => Object.fromEntries(toolkitCategories.map((category) => [category, resources.filter((item) => item.category === category).length])) as Record<ToolkitCategory, number>, [resources]);
  const filtering = filter !== "All" || !!query.trim();
  const clear = () => { setFilter("All"); setQuery(""); };

  const download = (resource: ToolkitResource) => {
    if (resource.pdfStatus !== "ready") {
      toast(`The PDF for “${resource.title}” isn't available yet. Please check back soon.`, "info");
      return;
    }
    if (user) recordLearning({ kind: "toolkit", ref: resource.id, label: resource.title });
  };

  return (
    <div className="toolkit-reference-page min-h-screen bg-background text-white">
      <div className="mx-auto w-full max-w-[1192px] space-y-6 px-5 py-10">
        <section className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface">
          <div className="relative z-10 grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:py-12">
            <div>
              <span className="inline-flex items-center rounded-full border border-brand-400/60 px-3 py-1 text-[10px] font-semibold text-brand-400">FREE LEARNING RESOURCES</span>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Reporting Toolkit<br /><span className="text-brand-400">Checklist Library</span></h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-white/70">A searchable library of reporting checklist PDFs. Browse a category or search a body region, then download the checklist you need.</p>
              <a href="#resources" className="mt-7 inline-flex items-center gap-3 rounded-lg bg-brand-500 px-6 py-3 text-xs font-bold text-background transition-colors hover:brightness-110"><ClipboardCheck className="h-4 w-4" /> Browse Free Checklists <ArrowDown className="h-4 w-4" /></a>
            </div>
            <div className="relative aspect-[3/2]">
              <Image src="/assets/toolkit-checklists.png" alt="Regional reporting checklists for every body region" fill priority sizes="(max-width: 1024px) 100vw, 520px" className="object-contain" />
            </div>
          </div>
        </section>

        <section id="resources" className="scroll-mt-6 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="shrink-0">
              <h2 className="text-xl font-bold">Reporting Checklist Library</h2>
              <p className="mt-1 text-sm text-white/65">{resources.length} PDF checklists — find the one you need and download it.</p>
            </div>
            <label className="flex h-11 min-w-0 items-center gap-2 rounded-full border border-border-subtle bg-background px-4 text-white/55 focus-within:border-brand-400 lg:w-96">
              <Search className="h-4 w-4 shrink-0 text-brand-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" aria-label="Search reporting checklists" placeholder="Search reporting checklists..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40" />
            </label>
          </div>

          <nav aria-label="Browse by category" className="mt-4 flex flex-wrap gap-2">
            {(["All", ...toolkitCategories] as Filter[]).map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${filter === item ? "border-brand-400 bg-brand-500 text-background" : "border-border-subtle bg-background text-white/70 hover:border-brand-400 hover:text-white"}`}>{item}<span className={`ml-1.5 text-[10px] ${filter === item ? "text-background/70" : "text-white/40"}`}>{item === "All" ? resources.length : counts[item]}</span></button>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
            <p aria-live="polite"><b className="text-brand-400">{visible.length} checklist{visible.length === 1 ? "" : "s"}</b>{filtering ? ` of ${resources.length}` : ""}</p>
            {filtering && <button type="button" onClick={clear} className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle px-3 font-semibold text-white/80 hover:border-brand-400"><X className="h-3.5 w-3.5" /> Clear search and filters</button>}
          </div>

          {resourcesQuery.loading ? (
            <BrandLoader label="Loading checklists" />
          ) : resourcesQuery.error && !resourcesQuery.data ? (
            <div role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-500/10 px-6 py-8 text-center text-sm text-red-100">We couldn&apos;t load the checklists. <button type="button" onClick={() => resourcesQuery.refetch()} className="font-semibold underline">Try again</button></div>
          ) : groups.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-border-subtle px-6 py-12 text-center">
              <SearchX className="h-8 w-8 text-brand-400" />
              <p className="mt-3 text-sm font-semibold">No checklists found</p>
              <p className="mt-1 max-w-md text-xs leading-5 text-white/55">{query.trim() ? `Nothing matches “${query.trim()}”. Try a body region such as chest, wrist or knee.` : "There are no checklists in this category yet."}</p>
              <button type="button" onClick={clear} className="mt-4 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background">Show all checklists</button>
            </div>
          ) : groups.map((group) => (
            <div key={group.category} className="mt-7" aria-labelledby={`cat-${group.category}`}>
              <h3 id={`cat-${group.category}`} className="flex items-center gap-2 border-b border-border-subtle pb-2 text-sm font-bold"><span className="h-2 w-2 rounded-full bg-brand-400" />{group.category}<span className="text-xs font-medium text-white/45">{group.items.length} checklist{group.items.length === 1 ? "" : "s"}</span></h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{group.items.map((resource) => <ResourceCard key={resource.id} resource={resource} onDownload={download} />)}</div>
            </div>
          ))}
        </section>

        <section className="grid overflow-hidden rounded-2xl border border-brand-400/60 bg-surface lg:grid-cols-[260px_1fr_270px]">
          <div className="relative min-h-56 lg:border-r lg:border-border-subtle">
            <Image src="/assets/chest_xray1.png" alt="Radiograph practice case" fill sizes="260px" className="object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface" />
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold text-brand-400">A checklist helps you know what to look for.</p>
            <h2 className="mt-2 text-2xl font-bold leading-8">Practice shows you whether<br />you can actually report it.</h2>
            <p className="mt-4 max-w-xl text-xs leading-5 text-white/70">Take what you’ve learned and apply it to real radiographic cases. Write the report yourself. Get immediate personalised feedback. See what you missed. Then try again.</p>
            <Link href={practiceHref} className="mt-5 inline-flex items-center gap-3 rounded-md bg-brand-500 px-7 py-3 text-xs font-bold text-background transition-colors hover:brightness-110"><ClipboardCheck className="h-4 w-4" /> {signedIn ? "Practise a case" : "Start Free Practice"}</Link>
            {!signedIn && <p className="mt-2 text-[10px] text-white/50">Full feedback &nbsp; • &nbsp; No credit card required</p>}
          </div>
          <div className="flex flex-col justify-center gap-5 border-t border-border-subtle p-6 text-xs lg:border-l lg:border-t-0">
            {[[HeartHandshake, "Real Clinical Cases"], [ClipboardCheck, "Rubric-Based Feedback"], [ShieldCheck, "Built for Exam Preparation"]].map(([Icon, label]) => {
              const LabelIcon = Icon as typeof ShieldCheck;
              return <div key={label as string} className="flex items-center gap-4"><LabelIcon className="h-6 w-6 text-brand-400" />{label as string}</div>;
            })}
          </div>
        </section>

        <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:flex-row">
          <div className="flex items-center gap-4"><Sparkles className="h-7 w-7 text-brand-400" /><div><p className="text-sm font-bold">Ready to improve your reporting?</p><p className="mt-1 text-xs text-white/55">Build confidence with structured practice and instant feedback.</p></div></div>
          <Link href={practiceHref} className="flex items-center gap-3 rounded-md bg-brand-500 px-7 py-3 text-xs font-bold text-background transition-colors hover:brightness-110">Start Reporting <ArrowRight className="h-4 w-4" /></Link>
        </section>
      </div>
    </div>
  );
}
