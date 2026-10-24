"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, CheckSquare, ClipboardCheck, FlaskConical, HeartHandshake, Lightbulb, Printer, Search, ShieldCheck, Sparkles } from "lucide-react";
import { recordLearning } from "@/lib/store/learning";
import { toolkitCategories, type ToolkitCategory, type ToolkitResource } from "@/lib/content/toolkit";
import { usePublished } from "@/lib/store/content";
import { useOptionalSessionUser } from "./SessionProvider";

type Filter = "All" | ToolkitCategory;

const filters: Filter[] = ["All", ...toolkitCategories];

function ResourceCard({ resource, selected, onSelect }: { resource: ToolkitResource; selected: boolean; onSelect: () => void }) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-xl border bg-background transition-colors ${selected ? "border-brand-400" : "border-border-subtle hover:border-brand-400"}`}>
      <div className="relative h-32 overflow-hidden bg-black">
        <Image src={resource.image} alt="" fill sizes="380px" className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <span className="absolute left-4 top-3 rounded-full border border-brand-400/40 bg-background/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-wide text-brand-400">{resource.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-bold leading-5">{resource.title}</h3>
        <p className="mt-2 text-xs leading-5 text-white/65">{resource.copy}</p>
        <div className="mt-auto pt-4">
          <button type="button" onClick={onSelect} aria-pressed={selected} className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-500 px-4 py-2.5 text-xs font-bold text-background transition-colors hover:brightness-110"><ClipboardCheck className="h-3.5 w-3.5" /> {selected ? "Viewing checklist" : "Open checklist"}</button>
        </div>
      </div>
    </article>
  );
}

function ChecklistView({ resource }: { resource: ToolkitResource }) {
  return (
    <section id="checklist" className="toolkit-print scroll-mt-6 rounded-2xl border border-brand-400/50 bg-surface p-5 sm:p-6" aria-label={resource.title}>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-400">{resource.region} · AABCS checklist</p>
          <h2 className="mt-1 text-2xl font-bold">{resource.title}</h2>
          <p className="mt-2 flex items-start gap-2 text-[11px] leading-5 text-sky-100/75"><FlaskConical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />Sample checklist content for the Phase 1 demo — pending the client-approved downloadable version.</p>
        </div>
        <button type="button" onClick={() => window.print()} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-border-subtle px-4 text-xs font-semibold text-white/85 transition hover:border-brand-400"><Printer className="h-4 w-4" /> Print checklist</button>
      </div>
      <ol className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {resource.checklist.map((section, index) => (
          <li key={section.heading} className="rounded-xl border border-border-subtle bg-background p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold"><span className="grid h-6 w-6 place-items-center rounded-full bg-brand-400/15 text-[11px] text-brand-300">{index + 1}</span>{section.heading}</h3>
            <ul className="mt-3 space-y-2 text-xs leading-5 text-white/75">{section.items.map((item) => <li key={item} className="flex gap-2"><CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />{item}</li>)}</ul>
          </li>
        ))}
      </ol>
      {resource.tips.length > 0 && <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-4"><p className="flex items-center gap-2 text-xs font-bold text-amber-200"><Lightbulb className="h-4 w-4" /> Practical reporting tips</p><ul className="mt-2 space-y-1 text-xs leading-5 text-white/75">{resource.tips.map((tip) => <li key={tip}>• {tip}</li>)}</ul></div>}
    </section>
  );
}

export function ReportingToolkitPage() {
  const resources = usePublished("toolkit");
  const user = useOptionalSessionUser();
  const signedIn = !!user;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const practiceHref = signedIn ? "/cases" : "/signup";
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visible = resources.filter((item) => (filter === "All" || item.category === filter) && (!search || `${item.title} ${item.region} ${item.category} ${item.copy}`.toLowerCase().includes(search)));
  const selected = resources.find((item) => item.id === selectedId) ?? null;

  useEffect(() => {
    if (user && selected) recordLearning(user.id, { kind: "toolkit", ref: selected.id, label: selected.title });
  }, [selected, user]);

  const open = (id: string) => {
    setSelectedId(id);
    window.setTimeout(() => document.getElementById("checklist")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <div className="toolkit-reference-page min-h-screen bg-background text-white">
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface">
          <div className="relative z-10 grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:py-12">
            <div>
              <span className="inline-flex items-center rounded-full border border-brand-400/60 px-3 py-1 text-[10px] font-semibold text-brand-400">FREE LEARNING RESOURCES</span>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Regional Reporting<br /><span className="text-brand-400">Checklists</span></h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-white/70">Quick-reference guides to help you report radiographs systematically using the AABCs approach.</p>
              <div className="mt-6 grid max-w-md grid-cols-3 gap-2 text-[10px] leading-4 text-white/65">
                {["Structured & systematic", "Key anatomy & alignment", "Practical reporting language"].map((item) => <span key={item} className="rounded-lg border border-border-subtle bg-background p-2.5">{item}</span>)}
              </div>
              <a href="#resources" className="mt-7 inline-flex items-center gap-3 rounded-lg bg-brand-500 px-6 py-3 text-xs font-bold text-background transition-colors hover:brightness-110"><ClipboardCheck className="h-4 w-4" /> Browse Free Checklists <ArrowDown className="h-4 w-4" /></a>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-border-subtle bg-white">
              <Image src="/assets/toolkit-checklists.jpg" alt="Regional reporting checklists for every body region" fill priority sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
            </div>
          </div>
        </section>

        <section id="resources" className="scroll-mt-6 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="shrink-0">
              <h2 className="text-xl font-bold">Free Regional Reporting Checklists</h2>
              <p className="mt-1 text-sm text-white/65">Know what to assess. Every time.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end">
              <label className="flex h-10 min-w-0 items-center gap-2 rounded-full border border-border-subtle bg-background px-4 text-white/55 focus-within:border-brand-400 sm:w-72">
                <Search className="h-4 w-4 shrink-0 text-brand-400" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search checklists" placeholder="Search checklists (e.g. chest, spine, knee...)" className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/40" />
              </label>
              <div className="flex flex-wrap gap-2">
                {filters.map((item) => (
                  <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${filter === item ? "border-brand-400 bg-brand-500 text-background" : "border-border-subtle bg-background text-white/70 hover:border-brand-400 hover:text-white"}`}>{item}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">{visible.map((resource) => <ResourceCard key={resource.id} resource={resource} selected={selectedId === resource.id} onSelect={() => open(resource.id)} />)}</div>
          {visible.length === 0 && <p className="py-16 text-center text-sm text-white/50">No checklists found. Try another region or clear the search.</p>}
          {resources.length > 0 && (
            <nav aria-label="Jump to a region" className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4 text-xs"><span className="font-semibold text-white/55">Jump to region:</span>{resources.map((item) => <button key={item.id} type="button" onClick={() => open(item.id)} aria-pressed={selectedId === item.id} className={`rounded-full border px-3 py-1 font-semibold transition ${selectedId === item.id ? "border-brand-400 bg-brand-400/15 text-brand-300" : "border-border-subtle text-white/70 hover:border-brand-400"}`}>{item.region}</button>)}</nav>
          )}
        </section>

        {selected && <ChecklistView resource={selected} />}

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
