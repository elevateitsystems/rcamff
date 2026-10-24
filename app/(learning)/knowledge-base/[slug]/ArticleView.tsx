"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Clock3, FileText } from "lucide-react";
import { usePublished } from "@/lib/store/content";
import { recordLearning } from "@/lib/store/learning";
import { useHydrated } from "@/lib/store/local";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { BookmarkButton } from "@/app/components/ui/BookmarkButton";

export function ArticleView({ slug }: { slug: string }) {
  const hydrated = useHydrated();
  const knowledgeArticles = usePublished("articles");
  const cases = usePublished("cases");
  const user = useOptionalSessionUser();
  const signedIn = !!user;
  const article = knowledgeArticles.find((item) => item.slug === slug);

  useEffect(() => {
    if (user && article) recordLearning(user.id, { kind: "article", ref: article.slug, label: article.title });
  }, [article, user]);

  if (!article) {
    return <div className="kb-reading-page"><div className="kb-reading-card" style={{ padding: 48, textAlign: "center" }}>{hydrated && <><h1 className="text-2xl font-bold">Article not found</h1><p className="mt-2 text-sm text-white/60">This article has been removed or is not yet published.</p><Link href="/knowledge-base" className="mt-5 inline-flex text-sm font-semibold text-brand-400">Browse the Knowledge Base →</Link></>}</div></div>;
  }
  const index = knowledgeArticles.findIndex((item) => item.slug === article.slug);
  const previous = knowledgeArticles[(index - 1 + knowledgeArticles.length) % knowledgeArticles.length];
  const next = knowledgeArticles[(index + 1) % knowledgeArticles.length];
  const related = [...knowledgeArticles.filter((item) => item.slug !== article.slug && item.category === article.category), ...knowledgeArticles.filter((item) => item.slug !== article.slug && item.category !== article.category)].slice(0, 3);
  const practiceCases = cases.filter((item) => item.relatedArticles.includes(article.slug)).slice(0, 3);

  return <div className="kb-reading-page"><article className="kb-reading-card">
    <header className="kb-reading-hero"><div className="kb-breadcrumb"><Link href="/knowledge-base">Knowledge Base</Link><ChevronRight size={12} /><span>{article.category}</span><ChevronRight size={12} /><b>{article.cardTitle}</b></div><span className="kb-category">{article.category}</span><h1>{article.title}</h1><p>{article.description}</p><div className="kb-reading-meta"><span><Clock3 size={13} /> {article.readTime}</span><span><FileText size={13} /> Knowledge Base article</span></div><div className="relative z-10 mt-4"><BookmarkButton kind="article" slug={article.slug} label={article.title} /></div></header>
    <div className="kb-reading-layout"><aside><b>ON THIS PAGE</b>{["Learning objective", "Core concept", ...article.sections.slice(0, 2).map((section) => section.title), "Related articles"].map((item, i, list) => <a key={item} className={i === 0 ? "active" : ""} href={i === list.length - 1 ? "#kb-related" : `#kb-section-${i}`}>{item}</a>)}</aside><div className="kb-reading-content">
      <section id="kb-section-0"><h2>Learning objective</h2><p>{article.overview[0]}</p></section><section id="kb-section-1"><h2>Core concept</h2><p>{article.concept}</p></section>
      <section id="kb-section-2"><h2>{article.sections[0]?.title || "Key concepts"}</h2><p>{article.sections[0]?.description}</p><div className="kb-reading-checks"><div><h3><Check size={14} /> Preferred approach</h3>{article.keyPoints.slice(0, 3).map((point) => <p key={point}>• {point}</p>)}</div><div className="avoid"><h3><Check size={14} /> Remember</h3>{article.keyPoints.slice(3).concat(article.sections[0]?.takeaway || []).map((point) => <p key={point}>• {point}</p>)}</div></div></section>
      {article.sections.slice(1).map((section, i) => <section key={section.title} id={`kb-section-${i + 3}`}><h2>{section.title}</h2><p>{section.description}</p><p className="kb-example"><strong>Example:</strong> {section.example}</p><p className="kb-takeaway"><strong>Key point:</strong> {section.takeaway}</p></section>)}
      <section id="kb-related"><h2>Related articles</h2><div className="mt-3 grid gap-2 sm:grid-cols-3">{related.map((item) => <Link key={item.slug} href={`/knowledge-base/${item.slug}`} className="rounded-lg border border-border-subtle bg-surface p-3 transition hover:border-brand-400"><span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-400">{item.category}</span><span className="mt-1 block text-sm font-semibold text-white">{item.title}</span><span className="mt-1 block text-xs text-white/50">{item.readTime}</span></Link>)}</div></section>
      <section className="kb-practice"><div><h2>Put it into practice</h2><p>{practiceCases.length ? `Apply this on a case: ${practiceCases.map((item) => item.code).join(", ")}.` : "Apply this to a case and get feedback on your report."}</p></div><Link href={signedIn ? (practiceCases[0] ? `/cases/${practiceCases[0].id}` : "/cases") : "/signup"}>{signedIn ? "Practise a case" : "Start free practice"} <ArrowRight size={14} /></Link></section>
      <nav className="kb-reading-nav"><Link href={`/knowledge-base/${previous.slug}`}><ArrowLeft size={14} /><span>Previous<br /><b>{previous.cardTitle}</b></span></Link><Link href={`/knowledge-base/${next.slug}`}><span>Next<br /><b>{next.cardTitle}</b></span><ArrowRight size={14} /></Link></nav>
    </div></div>
  </article></div>;
}
