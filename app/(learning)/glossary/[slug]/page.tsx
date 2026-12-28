"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Lightbulb, List, Tag, ThumbsDown, ThumbsUp, UserRound } from "lucide-react";
import { use, useEffect, useMemo } from "react";
import type { GlossaryRegion } from "@/lib/content/glossary";
import { usePublished, usePublishedQuery } from "@/lib/store/content";
import { recordLearning } from "@/lib/store/learning";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { BookmarkButton } from "@/app/components/ui/BookmarkButton";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const regionImages: Record<GlossaryRegion, string> = {
  Axial: "/assets/chest_xray.png", "Upper Limb": "/assets/chest_xray1.png", "Lower Limb": "/assets/xray_white.png",
  Spine: "/assets/xray_black.png", Pelvis: "/assets/chest_xray1.png", Paediatric: "/assets/chest_xray.png", General: "/assets/xray_black.png",
};

export default function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const termsQuery = usePublishedQuery("glossary");
  const terms = usePublished("glossary");
  const hydrated = !termsQuery.loading;
  const sorted = useMemo(() => [...terms].sort((a, b) => a.term.localeCompare(b.term)), [terms]);
  const index = sorted.findIndex((item) => item.slug === slug);
  const term = sorted[index];
  const user = useOptionalSessionUser();

  useEffect(() => {
    if (user && term) recordLearning({ kind: "glossary", ref: term.slug, label: term.term });
  }, [term, user]);

  if (!term) {
    return <div className="glossary-page"><div className="glossary-shell glossary-term-shell">
      {!hydrated && <BrandLoader label="Loading term" />}
      {hydrated && <div className="glossary-empty"><p>{termsQuery.error && !termsQuery.data ? "We couldn't load the glossary. Please refresh the page." : "This term isn't in the glossary."}</p><Link href="/glossary" className="mt-3 inline-flex text-brand-400">Browse all terms →</Link></div>}
    </div></div>;
  }

  const previous = sorted[(index - 1 + sorted.length) % sorted.length];
  const next = sorted[(index + 1) % sorted.length];
  const related = term.relatedTerms.map((relatedSlug) => sorted.find((item) => item.slug === relatedSlug)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const image = regionImages[term.bodyRegion];
  // Optional fields are only listed when the entry has them. Search synonyms are intentionally not shown.
  const details = ([
    ["Term", Tag, term.term],
    ["Category", BookOpen, term.category],
    ["Definition", BookOpen, term.definition],
    ["Reporting Example", List, term.reportingExample],
    ["Preferred Alternatives", ThumbsUp, term.preferredAlternatives.join(", ")],
    ["Avoid Using", ThumbsDown, term.avoidUsing.join(", ")],
    ["Body Region", UserRound, term.bodyRegion],
  ] as Array<[string, typeof Tag, string]>).filter(([, , content]) => content.trim());

  return <div className="glossary-page"><div className="glossary-shell glossary-term-shell">
    <nav className="glossary-breadcrumb" aria-label="Breadcrumb"><Link href="/glossary">Glossary</Link><ArrowRight size={11}/><span>{term.category}</span><ArrowRight size={11}/><span>{term.term}</span></nav>
    <header className="glossary-term-header"><div><h1>{term.term}</h1><div className="glossary-tags"><i>{term.category}</i><i>{term.bodyRegion}</i></div><div style={{ marginTop: 12 }}><BookmarkButton kind="glossary" slug={term.slug} label={term.term} /></div></div><div className="glossary-term-nav"><Link href={`/glossary/${previous.slug}`}><ArrowLeft size={12}/> Previous<small>{previous.term}</small></Link><Link href={`/glossary/${next.slug}`}>Next <ArrowRight size={12}/><small>{next.term}</small></Link></div></header>

    {term.clinicalPearl && <section className="glossary-pearl"><div><h2><Lightbulb size={17}/> Clinical Pearl</h2><p>{term.clinicalPearl}</p></div><Link href={`/cases?search=${encodeURIComponent(term.term.replace(/[’']s\b/, "").split(" ")[0])}`}><ExternalLink size={14}/> Practise with a case</Link></section>}
    <div className="glossary-detail-grid"><section className="glossary-detail-list">{details.map(([label, Icon, content]) => <div key={label}><div><Icon size={15}/><b>{label}</b></div><p>{content}</p></div>)}</section><section className="glossary-example"><h2>Example Image</h2><div><Image src={image} alt={`${term.bodyRegion} radiograph`} fill sizes="360px"/></div><p>Decorative {term.bodyRegion.toLowerCase()} image for orientation only — it does not demonstrate {term.term}.</p><a href={image} target="_blank" rel="noreferrer"><ExternalLink size={13}/> Enlarge Image</a></section></div>
    {related.length > 0 && <section className="glossary-related"><BookOpen size={15}/><div><b>Related Terms</b><p>Continue building your knowledge with these related terms.</p></div>{related.map((item) => <Link href={`/glossary/${item.slug}`} key={item.slug}>{item.term}<small>→</small></Link>)}</section>}
  </div></div>;
}
