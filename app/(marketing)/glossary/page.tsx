"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bone, BookOpen, FileText, Ruler, Search, Sparkles, UserRound } from "lucide-react";
import { useState } from "react";

const categories = [
  ["Anatomy", "310 terms", Bone], ["Pathology", "280 terms", Sparkles], ["Measurements", "120 terms", Ruler],
  ["Lines of Mensuration", "95 terms", ArrowRight], ["Reporting Terms", "210 terms", FileText], ["Imaging Technique", "85 terms", BookOpen],
  ["Positioning", "65 terms", UserRound], ["Descriptive Terminology", "126 terms", FileText],
] as const;
const regions = [["Axial", "280 terms"], ["Upper Limb", "120 terms"], ["Lower Limb", "170 terms"], ["Spine", "320 terms"], ["Pelvis", "110 terms"], ["Paediatric", "90 terms"]];

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const search = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) window.location.href = "/glossary/shentons-line";
  };

  return <main className="glossary-page"><div className="glossary-shell">
    <section className="glossary-hero">
      <Image src="/assets/chest_xray.png" alt="Chest radiographs" fill priority className="glossary-hero-image" />
      <div className="glossary-hero-fade" />
      <div className="glossary-hero-copy"><h1>Glossary</h1><h2>Radiographic Reporting Dictionary</h2><p>Search over 1,200 radiographic reporting terms, anatomy, pathology, measurements and reporting language used by professionals.</p>
        <form onSubmit={search} className="glossary-search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for a term, phrase or concept..."/><button>Search</button></form>
        <div className="glossary-popular"><span>Popular:</span>{["Shenton’s Line", "Osteophyte", "Scaphoid", "Pneumothorax", "Böhler’s Angle", "Lisfranc"].map(term => <Link href="/glossary/shentons-line" key={term}>{term}</Link>)}</div>
      </div>
    </section>

    <GlossaryHeading title="Browse by Category" />
    <div className="glossary-category-grid">{categories.map(([name, count, Icon]) => <Link href="/glossary/shentons-line" key={name} className="glossary-category"><Icon size={25}/><b>{name}</b><small>{count}</small></Link>)}</div>

    <GlossaryHeading title="Browse by Body Region" />
    <div className="glossary-region-grid">{regions.map(([name, count], index) => <Link href="/glossary/shentons-line" key={name} className="glossary-region"><div><Image src={index % 2 ? "/assets/chest_xray1.png" : "/assets/chest_xray.png"} alt="" fill sizes="170px"/></div><b>{name}</b><small>{count}</small></Link>)}</div>
  </div></main>;
}

function GlossaryHeading({ title }: { title: string }) {
  return <div className="glossary-section-heading"><h2>{title}</h2><Link href="/glossary/shentons-line">View all <ArrowRight size={13}/></Link></div>;
}
