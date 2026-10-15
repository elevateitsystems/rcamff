"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  Search,
  SlidersHorizontal,
} from "lucide-react";

type LibraryArticle = {
  title: string;
  category: string;
  description: string;
  readTime: string;
  image: string;
  href: string;
};

const libraryArticles: LibraryArticle[] = [
  {
    title: "Abnormal Reporting Phrases",
    category: "Clinical reporting",
    description: "Use precise language to communicate abnormal radiographic findings.",
    readTime: "6 min read",
    image: "/assets/chest_xray1.png",
    href: "/knowledge-base/clear-impression",
  },
  {
    title: "Normal Chest Radiograph Anatomy",
    category: "Chest anatomy",
    description: "Build a reliable reference for normal appearances on a chest radiograph.",
    readTime: "8 min read",
    image: "/assets/chest_xray.png",
    href: "/knowledge-base/silhouette-sign",
  },
  {
    title: "Knee Alignment",
    category: "Image interpretation",
    description: "Assess alignment systematically and describe it with confidence.",
    readTime: "5 min read",
    image: "/assets/xray_black.png",
    href: "/cases",
  },
  {
    title: "Degenerative Changes in the Spine",
    category: "Pathology",
    description: "Recognise common degenerative features and report their significance.",
    readTime: "7 min read",
    image: "/assets/xray_white.png",
    href: "/knowledge-base/airspace-opacity",
  },
];

const filters = ["All", "Anatomy", "Pathology", "Reporting", "Image quality"];

const learningPoints = [
  "Use descriptive language before offering a diagnosis.",
  "Prioritise the most clinically important abnormality.",
  "State relevant negative findings when they answer the question.",
  "Match the certainty of the phrase to the evidence.",
];

const fractureFindings = [
  "Describe the fracture site",
  "State displacement and angulation",
  "Comment on joint involvement",
];

function ChecklistCard({
  title,
  items,
  tone = "teal",
}: {
  title: string;
  items: string[];
  tone?: "teal" | "red";
}) {
  const isRed = tone === "red";

  return (
    <section
      className={`rounded-lg border p-3 ${
        isRed
          ? "border-rose-400/20 bg-rose-500/[0.08]"
          : "border-brand-400/20 bg-brand-400/[0.08]"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`grid h-5 w-5 place-items-center rounded-md ${
            isRed ? "bg-rose-400/15 text-rose-300" : "bg-brand-400/15 text-brand-300"
          }`}
        >
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        <h3 className="text-[10px] font-extrabold text-white">{title}</h3>
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-1.5 text-[9px] leading-4 text-white/60">
            <span className={`mt-1 h-1 w-1 shrink-0 rounded-full ${isRed ? "bg-rose-300" : "bg-brand-300"}`} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ArticleWorkspace() {
  return (
    <article className="min-h-[760px] min-w-0 overflow-hidden rounded-xl border border-white/[0.09] bg-[#081b25] shadow-2xl xl:min-h-[calc(100vh-2rem)]">
      <header className="relative overflow-hidden border-b border-white/[0.08] px-5 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pt-5">
        <div className="absolute inset-y-0 right-0 w-[42%] opacity-50 sm:w-[34%]">
          <Image
            src="/assets/chest_xray1.png"
            alt="Radiograph used as an article header image"
            fill
            sizes="34vw"
            className="object-cover object-center grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081b25] via-[#081b25]/70 to-[#081b25]/10" />
        </div>

        <div className="relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[9px] font-semibold text-white/35">
            <span>Knowledge Base</span>
            <ChevronRight className="h-2.5 w-2.5" />
            <span>Reporting</span>
            <ChevronRight className="h-2.5 w-2.5" />
            <span className="text-white/55">Abnormal Reporting Phrases</span>
          </nav>
          <span className="mt-4 inline-flex rounded border border-brand-400/25 bg-brand-400/10 px-2 py-1 text-[8px] font-black uppercase tracking-[0.14em] text-brand-300">
            Clinical reporting
          </span>
          <h1 className="mt-2 max-w-[70%] text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl">
            Abnormal Reporting Phrases
          </h1>
          <p className="mt-2 max-w-[66%] text-[10px] leading-5 text-white/55 sm:text-[11px]">
            A practical guide to describing abnormal findings clearly, consistently and with the right level of certainty.
          </p>
          <div className="mt-3 flex items-center gap-3 text-[9px] font-semibold text-white/40">
            <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3 text-brand-300" />6 min read</span>
            <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3 text-brand-300" />Updated today</span>
          </div>
        </div>
      </header>

      <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[116px_minmax(0,1fr)] lg:gap-7">
        <nav aria-label="On this page" className="lg:border-r lg:border-white/[0.08] lg:pr-4">
          <p className="text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">On this page</p>
          <div className="mt-3 flex gap-3 overflow-x-auto lg:block lg:space-y-2">
            {["Learning objective", "Core concept", "General findings", "Fracture reporting"].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                className={`block min-w-max border-l-2 py-0.5 pl-2 text-[9px] font-semibold transition lg:min-w-0 ${
                  index === 0 ? "border-brand-400 text-brand-300" : "border-transparent text-white/40 hover:border-brand-400/50 hover:text-white/70"
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </nav>

        <div className="min-w-0 space-y-5">
          <section id="learning-objective">
            <h2 className="text-sm font-extrabold text-white">Learning objective</h2>
            <p className="mt-2 text-[10px] leading-5 text-white/55 sm:text-[11px]">
              By the end of this guide you should be able to describe abnormal findings using professional language that is specific, clinically useful and appropriately cautious.
            </p>
          </section>

          <section id="core-concept" className="border-t border-white/[0.08] pt-4">
            <h2 className="text-sm font-extrabold text-white">Core concept</h2>
            <p className="mt-2 text-[10px] leading-5 text-white/55 sm:text-[11px]">
              Good reporting separates what you see from what you think it means. Describe the appearance first, then use calibrated terms to communicate the most likely interpretation.
            </p>
          </section>

          <section id="general-findings" className="border-t border-white/[0.08] pt-4">
            <h2 className="text-sm font-extrabold text-white">General abnormal findings</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <ChecklistCard title="Preferred language" items={learningPoints} />
              <ChecklistCard title="Avoid" tone="red" items={["Vague terms", "Unclear severity", "Diagnosing without context", "Directing the reader to search"]} />
            </div>
          </section>

          <section id="fracture-reporting" className="border-t border-white/[0.08] pt-4">
            <h2 className="text-sm font-extrabold text-white">Fracture reporting</h2>
            <p className="mt-2 text-[10px] leading-5 text-white/55 sm:text-[11px]">
              Describe the fracture in a consistent order so the referring clinician can quickly understand its location, morphology and clinical relevance.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <ChecklistCard title="Preferred structure" items={fractureFindings} />
              <ChecklistCard title="Avoid" tone="red" items={["Missing the projection", "Ignoring alignment", "Overlooking associated injury"]} />
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
            <span className="text-[9px] text-white/35">Progress saved automatically</span>
            <Link href="/knowledge-base/clear-impression" className="inline-flex items-center gap-1.5 text-[10px] font-bold text-brand-300 transition hover:text-brand-200">
              Open full guide <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function KnowledgeBaseWorkspace() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return libraryArticles.filter((article) => {
      const matchesQuery = !normalizedQuery || `${article.title} ${article.category}`.toLowerCase().includes(normalizedQuery);
      const matchesFilter = activeFilter === "All" || article.category.toLowerCase().includes(activeFilter.toLowerCase());
      return matchesQuery && matchesFilter;
    });
  }, [activeFilter, query]);

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <div className="grid gap-4 xl:grid-cols-[minmax(290px,350px)_minmax(0,1fr)]">
        <aside className="flex min-h-[680px] flex-col rounded-xl border border-white/[0.09] bg-[#071923] p-4 shadow-2xl sm:p-5 xl:h-[calc(100vh-2rem)] xl:max-h-[920px] xl:min-h-[760px]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
                <BookOpen className="h-5 w-5 text-brand-300" /> Knowledge Base
              </p>
              <p className="mt-1 text-[10px] leading-4 text-white/40">In-depth learning to build your radiographic reporting skills.</p>
            </div>
            <button type="button" aria-label="Knowledge base options" className="grid h-7 w-7 place-items-center rounded-md text-white/35 transition hover:bg-white/5 hover:text-white">
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>

          <label className="relative mt-4 block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-brand-300/70" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search knowledge base"
              className="w-full rounded-lg border border-white/[0.1] bg-[#0a2430] py-2.5 pl-9 pr-3 text-[10px] text-white outline-none placeholder:text-white/30 focus:border-brand-400/50"
            />
          </label>

          <div className="mt-3 flex gap-1 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-md px-2 py-1.5 text-[9px] font-bold transition ${
                  activeFilter === filter ? "bg-brand-400 text-[#062027]" : "bg-white/[0.04] text-white/45 hover:bg-white/[0.08] hover:text-white/75"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-b border-white/[0.08] pb-2">
            <p className="text-[10px] font-semibold text-white/40">{filteredArticles.length} articles</p>
            <span className="text-[9px] text-white/30">Recently updated</span>
          </div>

          <div className="mt-3 space-y-2 overflow-y-auto pr-1">
            {filteredArticles.map((article, index) => (
              <Link
                key={article.title}
                href={article.href}
                className={`group grid grid-cols-[52px_minmax(0,1fr)_26px] items-center gap-2 rounded-lg border p-2 transition ${
                  index === 0
                    ? "border-brand-400/35 bg-brand-400/[0.09]"
                    : "border-white/[0.08] bg-[#0a2530] hover:border-brand-400/30 hover:bg-brand-400/[0.06]"
                }`}
              >
                <span className="relative h-14 overflow-hidden rounded-md border border-white/10 bg-black">
                  <Image src={article.image} alt="" fill sizes="52px" className="object-cover grayscale transition duration-300 group-hover:scale-105" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[10px] font-extrabold text-white">{article.title}</span>
                  <span className="mt-1 block line-clamp-2 text-[8px] leading-3.5 text-white/40">{article.description}</span>
                  <span className="mt-1.5 flex items-center gap-2 text-[8px] font-semibold text-white/35">
                    <span className="text-brand-300/80">{article.category}</span>
                    <span className="inline-flex items-center gap-1"><Clock3 className="h-2.5 w-2.5" />{article.readTime}</span>
                  </span>
                </span>
                <span className="grid h-6 w-6 place-items-center rounded-full border border-brand-400/25 bg-brand-400/10 text-brand-300 transition group-hover:bg-brand-400 group-hover:text-[#062027]">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
            {filteredArticles.length === 0 && <p className="rounded-lg border border-dashed border-white/10 p-4 text-center text-[10px] text-white/40">No articles found.</p>}
          </div>

          <div className="mt-auto border-t border-white/[0.08] pt-3">
            <p className="text-[9px] leading-4 text-white/30">Keep your clinical knowledge current with short, practical guides.</p>
          </div>
        </aside>

        <ArticleWorkspace />
      </div>
    </main>
  );
}

export default function AdminKnowledgeBasePage() {
  return <KnowledgeBaseWorkspace />;
}
