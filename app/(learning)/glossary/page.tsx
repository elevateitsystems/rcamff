"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bone, ChevronLeft, ChevronRight, BookOpen, FileText, Ruler, Search, Sparkles, UserRound, X } from "lucide-react";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { filterByBodyRegion, filterByCategory, glossaryCategories, glossaryRegions, searchGlossary, type GlossaryCategory, type GlossaryRegion } from "@/lib/content/glossary";
import { usePublished, usePublishedQuery } from "@/lib/store/content";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const categoryIcons: Record<GlossaryCategory, typeof Bone> = {
  Anatomy: Bone, Pathology: Sparkles, Measurements: Ruler, "Lines of Mensuration": ArrowRight,
  "Reporting Terms": FileText, "Imaging Technique": BookOpen, Positioning: UserRound, "Descriptive Terminology": FileText,
};
const regionImages: Record<GlossaryRegion, string> = {
  Axial: "/assets/chest_xray.png", "Upper Limb": "/assets/chest_xray1.png", "Lower Limb": "/assets/xray_white.png",
  Spine: "/assets/xray_black.png", Pelvis: "/assets/chest_xray1.png", Paediatric: "/assets/chest_xray.png", General: "/assets/xray_black.png",
};
const PAGE_SIZE = 10;
const popular = ["Shenton's Line", "Osteophyte", "Scaphoid", "Pneumothorax", "Böhler's Angle", "Lisfranc"];

function pageItems(page: number, count: number): Array<number | "gap-start" | "gap-end"> {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);
  const items: Array<number | "gap-start" | "gap-end"> = [1];
  if (page > 3) items.push("gap-start");
  for (let value = Math.max(2, page - 1); value <= Math.min(count - 1, page + 1); value += 1) items.push(value);
  if (page < count - 2) items.push("gap-end");
  items.push(count);
  return items;
}

function Pagination({ page, pageCount, total, onChange }: { page: number; pageCount: number; total: number; onChange: (page: number) => void }) {
  const first = (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, total);
  return (
    <nav className="glossary-pagination" aria-label="Glossary pages">
      <p aria-live="polite">Showing {first}–{last} of {total} terms</p>
      <div>
        <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page"><ChevronLeft size={15} /></button>
        {pageItems(page, pageCount).map((item) => typeof item === "number"
          ? <button type="button" key={item} onClick={() => onChange(item)} aria-current={item === page ? "page" : undefined} aria-label={`Page ${item}`} className={item === page ? "is-active" : ""}>{item}</button>
          : <span key={item} aria-hidden="true">…</span>)}
        <button type="button" onClick={() => onChange(page + 1)} disabled={page === pageCount} aria-label="Next page"><ChevronRight size={15} /></button>
      </div>
    </nav>
  );
}

function GlossaryBrowser() {
  const params = useSearchParams();
  const termsQuery = usePublishedQuery("glossary");
  const terms = usePublished("glossary");
  // Search, Category and Body Region are three alternative ways to browse — choosing one resets the others.
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<GlossaryCategory | null>(null);
  const [region, setRegion] = useState<GlossaryRegion | null>(null);

  const results = useMemo(() => {
    if (category) return filterByCategory(terms, category);
    if (region) return filterByBodyRegion(terms, region);
    return searchGlossary(terms, query);
  }, [category, query, region, terms]);
  const filtering = !!(query.trim() || category || region);
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const goToPage = (next: number) => { setPage(next); document.getElementById("glossary-results")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const clear = () => { setQuery(""); setCategory(null); setRegion(null); setPage(1); };
  const search = (value: string) => { setQuery(value); setCategory(null); setRegion(null); setPage(1); };
  const chooseCategory = (name: GlossaryCategory | null) => { setCategory(name); setRegion(null); setQuery(""); setPage(1); };
  const chooseRegion = (name: GlossaryRegion | null) => { setRegion(name); setCategory(null); setQuery(""); setPage(1); };
  const heading = category ? `${category} (${results.length})` : region ? `${region} (${results.length})` : query.trim() ? `${results.length} matching term${results.length === 1 ? "" : "s"}` : "All terms (A–Z)";

  return <div className="glossary-page"><div className="glossary-shell">
    <section className="glossary-hero">
      <Image src="/assets/glossary-hero-student.jpg" alt="Radiography student writing a report beside a laptop" fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="glossary-hero-image" />
      <div className="glossary-hero-fade" />
      <div className="glossary-hero-copy"><span className="kb-eyebrow">GLOSSARY</span><h1>Radiographic Reporting Dictionary</h1><p>Search {terms.length} radiographic reporting terms covering anatomy, pathology, measurements and the reporting language used by professionals.</p>
        <form onSubmit={(event) => { event.preventDefault(); document.getElementById("glossary-results")?.scrollIntoView({ behavior: "smooth" }); }} className="glossary-search" role="search"><Search size={15}/><input value={query} onChange={(event) => search(event.target.value)} placeholder="Search for a term, phrase or concept..." aria-label="Search the glossary"/><button>Search</button></form>
        <div className="glossary-popular"><span>Popular:</span>{popular.map((term) => <button type="button" key={term} onClick={() => search(term.replace(/[’']s\b/, "").split(" ")[0])}>{term}</button>)}</div>
      </div>
    </section>

    <div className="glossary-section-heading"><h2>Browse by Category</h2>{filtering && <button type="button" onClick={clear}>Clear filters <X size={13}/></button>}</div>
    <div className="glossary-category-grid">{glossaryCategories.map((name) => { const Icon = categoryIcons[name]; return <button type="button" key={name} aria-pressed={category === name} onClick={() => chooseCategory(category === name ? null : name)} className={`glossary-category ${category === name ? "is-active" : ""}`}><Icon size={25}/><b>{name}</b><small>{terms.filter((term) => term.category === name).length} terms</small></button>; })}</div>

    <div className="glossary-section-heading"><h2>Browse by Body Region</h2></div>
    <div className="glossary-region-grid">{glossaryRegions.map((name) => <button type="button" key={name} aria-pressed={region === name} onClick={() => chooseRegion(region === name ? null : name)} className={`glossary-region ${region === name ? "is-active" : ""}`}><div><Image src={regionImages[name]} alt="" fill sizes="170px"/></div><b>{name}</b><small>{terms.filter((term) => term.bodyRegion === name).length} terms</small></button>)}</div>

    <div className="glossary-section-heading" id="glossary-results"><h2>{heading}</h2></div>
    {termsQuery.loading ? (
      <BrandLoader label="Loading the glossary" />
    ) : termsQuery.error && !termsQuery.data ? (
      <p className="glossary-empty" role="alert">We couldn&apos;t load the glossary. <button type="button" onClick={() => termsQuery.refetch()}>Try again</button></p>
    ) : results.length === 0 ? (
      <p className="glossary-empty">No terms match. Try a different word or <button type="button" onClick={clear}>clear the filters</button>.</p>
    ) : (
      <ul className="glossary-results">{visible.map((term) => <li key={term.slug}><Link href={`/glossary/${term.slug}`}><span><b>{term.term}</b><small>{term.category} · {term.bodyRegion}</small></span><p>{term.definition}</p><ArrowRight size={16}/></Link></li>)}</ul>
    )}
    {results.length > PAGE_SIZE && <Pagination page={current} pageCount={pageCount} total={results.length} onChange={goToPage} />}
  </div></div>;
}

export default function GlossaryPage() {
  return <Suspense fallback={null}><GlossaryBrowser /></Suspense>;
}
