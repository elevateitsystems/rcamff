"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bone, BookOpen, FileText, Ruler, Search, Sparkles, UserRound, X } from "lucide-react";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { glossaryCategories, glossaryRegions, type GlossaryCategory, type GlossaryRegion } from "@/lib/content/glossary";
import { usePublished } from "@/lib/store/content";

const categoryIcons: Record<GlossaryCategory, typeof Bone> = {
  Anatomy: Bone, Pathology: Sparkles, Measurements: Ruler, "Lines of Mensuration": ArrowRight,
  "Reporting Terms": FileText, "Imaging Technique": BookOpen, Positioning: UserRound, "Descriptive Terminology": FileText,
};
const regionImages: Record<GlossaryRegion, string> = {
  Axial: "/assets/chest_xray.png", "Upper Limb": "/assets/chest_xray1.png", "Lower Limb": "/assets/xray_white.png",
  Spine: "/assets/xray_black.png", Pelvis: "/assets/chest_xray1.png", Paediatric: "/assets/chest_xray.png", General: "/assets/xray_black.png",
};
const popular = ["Shenton's Line", "Osteophyte", "Scaphoid", "Pneumothorax", "Böhler's Angle", "Lisfranc"];

function GlossaryBrowser() {
  const params = useSearchParams();
  const terms = usePublished("glossary");
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<GlossaryCategory | null>(null);
  const [region, setRegion] = useState<GlossaryRegion | null>(null);

  const results = useMemo(() => {
    const text = query.trim().toLowerCase();
    return terms
      .filter((term) => (!category || term.category === category) && (!region || term.region === region))
      .filter((term) => !text || `${term.term} ${term.alternatives.join(" ")} ${term.definition}`.toLowerCase().includes(text))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [category, query, region, terms]);
  const filtering = !!(query.trim() || category || region);
  const clear = () => { setQuery(""); setCategory(null); setRegion(null); };

  return <div className="glossary-page"><div className="glossary-shell">
    <section className="glossary-hero">
      <Image src="/assets/glossary-hero-student.jpg" alt="Radiography student writing a report beside a laptop" fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="glossary-hero-image" />
      <div className="glossary-hero-fade" />
      <div className="glossary-hero-copy"><h1>Glossary</h1><h2>Radiographic Reporting Dictionary</h2><p>Search {terms.length} radiographic reporting terms covering anatomy, pathology, measurements and the reporting language used by professionals.</p>
        <form onSubmit={(event) => { event.preventDefault(); document.getElementById("glossary-results")?.scrollIntoView({ behavior: "smooth" }); }} className="glossary-search" role="search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for a term, phrase or concept..." aria-label="Search the glossary"/><button>Search</button></form>
        <div className="glossary-popular"><span>Popular:</span>{popular.map((term) => <button type="button" key={term} onClick={() => setQuery(term.replace(/[’']s\b/, "").split(" ")[0])}>{term}</button>)}</div>
      </div>
    </section>

    <div className="glossary-section-heading"><h2>Browse by Category</h2>{filtering && <button type="button" onClick={clear}>Clear filters <X size={13}/></button>}</div>
    <div className="glossary-category-grid">{glossaryCategories.map((name) => { const Icon = categoryIcons[name]; return <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(category === name ? null : name)} className={`glossary-category ${category === name ? "is-active" : ""}`}><Icon size={25}/><b>{name}</b><small>{terms.filter((term) => term.category === name).length} terms</small></button>; })}</div>

    <div className="glossary-section-heading"><h2>Browse by Body Region</h2></div>
    <div className="glossary-region-grid">{glossaryRegions.map((name) => <button type="button" key={name} aria-pressed={region === name} onClick={() => setRegion(region === name ? null : name)} className={`glossary-region ${region === name ? "is-active" : ""}`}><div><Image src={regionImages[name]} alt="" fill sizes="170px"/></div><b>{name}</b><small>{terms.filter((term) => term.region === name).length} terms</small></button>)}</div>

    <div className="glossary-section-heading" id="glossary-results"><h2>{filtering ? `${results.length} matching term${results.length === 1 ? "" : "s"}` : "All terms (A–Z)"}</h2></div>
    {results.length === 0 ? (
      <p className="glossary-empty">No terms match. Try a different word or <button type="button" onClick={clear}>clear the filters</button>.</p>
    ) : (
      <ul className="glossary-results">{results.map((term) => <li key={term.slug}><Link href={`/glossary/${term.slug}`}><span><b>{term.term}</b><small>{term.category} · {term.region}</small></span><p>{term.definition}</p><ArrowRight size={16}/></Link></li>)}</ul>
    )}
  </div></div>;
}

export default function GlossaryPage() {
  return <Suspense fallback={null}><GlossaryBrowser /></Suspense>;
}
