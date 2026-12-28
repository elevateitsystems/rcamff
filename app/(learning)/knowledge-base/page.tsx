"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, FlaskConical, Search, SearchX, X } from "lucide-react";
import { useMemo, useState } from "react";
import { kbRegions, knowledgeTypes, searchableText } from "@/lib/content/knowledge-base";
import { usePublished, usePublishedQuery } from "@/lib/store/content";
import { useLearning } from "@/lib/store/learning";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { Chip } from "@/app/components/ui/Primitives";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const selectClass = "h-11 w-full rounded-lg border border-border-subtle bg-background px-3 text-sm text-white outline-none transition focus:border-brand-400";
const labelClass = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-white/45";

export default function KnowledgeBasePage() {
  const articlesQuery = usePublishedQuery("articles");
  const articles = usePublished("articles");
  const user = useOptionalSessionUser();
  const learning = useLearning(user?.id ?? "guest");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [type, setType] = useState("All");
  const [savedOnly, setSavedOnly] = useState(false);

  const categories = useMemo(() => [...new Set(articles.map((article) => article.category))].sort(), [articles]);
  const index = useMemo(() => new Map(articles.map((article) => [article.slug, searchableText(article)])), [articles]);
  const visible = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return articles.filter((article) => {
      if (category !== "All" && article.category !== category) return false;
      if (region !== "All" && article.region !== region) return false;
      if (type !== "All" && article.knowledgeType !== type) return false;
      if (savedOnly && !learning.savedArticles.includes(article.slug)) return false;
      const text = index.get(article.slug) ?? "";
      return terms.every((term) => text.includes(term));
    });
  }, [articles, category, index, learning.savedArticles, query, region, savedOnly, type]);

  const filtering = !!query.trim() || category !== "All" || region !== "All" || type !== "All" || savedOnly;
  const clear = () => { setQuery(""); setCategory("All"); setRegion("All"); setType("All"); setSavedOnly(false); };

  return (
    <div className="kb-home">
      <div className="kb-home-shell">
        <section className="kb-hero">
          <div className="kb-hero-copy">
            <span className="kb-eyebrow">KNOWLEDGE BASE</span>
            <h1>Build Your Reporting<br />Knowledge.</h1>
            <p>In-depth learning articles to build your radiographic reporting skills — concepts, anatomy, technique and reporting language.</p>
          </div>
          <Image src="/assets/students at study table.png" alt="" fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="kb-hero-image" />
        </section>

        <section className="mt-4 rounded-xl border border-border-subtle bg-surface p-4 sm:p-5" aria-label="Search and filter articles">
          <label className="relative block">
            <span className="sr-only">Search the Knowledge Base</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search by title, KB ID, keyword or content (e.g. KB-AGE-012, osteophyte)…" className="h-12 w-full rounded-lg border border-border-subtle bg-background pl-10 pr-4 text-sm text-white placeholder-white/40 outline-none transition focus:border-brand-400" />
          </label>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label><span className={labelClass}>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)} className={selectClass}><option value="All">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label><span className={labelClass}>Region</span><select value={region} onChange={(event) => setRegion(event.target.value)} className={selectClass}><option value="All">All regions</option>{kbRegions.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label><span className={labelClass}>Knowledge Type</span><select value={type} onChange={(event) => setType(event.target.value)} className={selectClass}><option value="All">All types</option>{knowledgeTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-white/70" aria-live="polite"><b className="text-brand-400">{visible.length} article{visible.length === 1 ? "" : "s"}</b>{filtering ? ` of ${articles.length}` : ""}</p>
            <div className="flex items-center gap-3">
              {user && <label className="flex cursor-pointer items-center gap-2 text-xs text-white/70"><input type="checkbox" checked={savedOnly} onChange={(event) => setSavedOnly(event.target.checked)} className="h-4 w-4 accent-teal-400" /> Saved only</label>}
              <button type="button" onClick={clear} disabled={!filtering} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle px-3 text-xs font-semibold text-white/80 transition hover:border-brand-400 disabled:opacity-40"><X className="h-3.5 w-3.5" /> Clear filters</button>
            </div>
          </div>
        </section>

        {articlesQuery.loading ? (
          <BrandLoader label="Loading articles" />
        ) : articlesQuery.error && !articlesQuery.data ? (
          <p role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-500/10 px-6 py-8 text-center text-sm text-red-100">We couldn&apos;t load the Knowledge Base. <button type="button" onClick={() => articlesQuery.refetch()} className="font-semibold underline">Try again</button></p>
        ) : visible.length === 0 ? (
          <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed border-border-subtle px-6 py-12 text-center">
            <SearchX className="h-8 w-8 text-brand-400" />
            <p className="mt-3 text-sm font-semibold">{savedOnly && !filtering ? "No saved articles" : "No articles match your search"}</p>
            <p className="mt-1 max-w-md text-xs leading-5 text-white/55">{savedOnly ? "Use “Save” on an article to keep it here." : "Try a different keyword or remove a filter."}</p>
            <button type="button" onClick={clear} className="mt-4 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background">Clear filters</button>
          </div>
        ) : (
          <section className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Articles">
            {visible.map((article) => (
              <article key={article.slug} className="flex flex-col rounded-xl border border-border-subtle bg-surface p-5 transition hover:border-brand-400">
                <div className="flex flex-wrap items-center gap-1.5"><Chip tone="brand">{article.kbId}</Chip>{article.demo && <Chip tone="warn"><FlaskConical className="h-3 w-3" /> Demo content</Chip>}</div>
                <h2 className="mt-3 text-lg font-bold leading-snug text-white"><Link href={`/knowledge-base/${article.slug}`} className="hover:text-brand-300">{article.title}</Link></h2>
                <dl className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <div><dt className="sr-only">Category</dt><dd><Chip>{article.category}</Chip></dd></div>
                  <div><dt className="sr-only">Region</dt><dd><Chip>{article.region}</Chip></dd></div>
                  <div><dt className="sr-only">Knowledge Type</dt><dd><Chip tone="exam">{article.knowledgeType}</Chip></dd></div>
                </dl>
                <p className="mt-3 flex-1 text-sm leading-6 text-white/65">{article.summary}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
                  <span className="flex items-center gap-1.5 text-xs text-white/50"><Clock3 className="h-3.5 w-3.5" />{article.readTime}</span>
                  <Link href={`/knowledge-base/${article.slug}`} aria-label={`Read article: ${article.title}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-400 hover:text-brand-300">Read Article <ArrowRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            ))}
          </section>
        )}
        <p className="kb-footer-note">Keep your clinical knowledge current with short, practical guides.</p>
      </div>
    </div>
  );
}
