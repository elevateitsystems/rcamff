import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Clock3, FileText } from "lucide-react";
import { getKnowledgeArticle, knowledgeArticles } from "@/app/(dashboard)/knowledge-base/articles";

export function generateStaticParams() { return knowledgeArticles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = getKnowledgeArticle((await params).slug);
  return article
    ? { title: article.title, description: article.description }
    : { title: "Knowledge Base article" };
}

export default async function KnowledgeBaseArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getKnowledgeArticle(slug);
  if (!article) notFound();
  const index = knowledgeArticles.findIndex((item) => item.slug === article.slug);
  const previous = knowledgeArticles[(index - 1 + knowledgeArticles.length) % knowledgeArticles.length];
  const next = knowledgeArticles[(index + 1) % knowledgeArticles.length];
  return <main className="kb-reading-page"><article className="kb-reading-card">
    <header className="kb-reading-hero"><div className="kb-breadcrumb"><Link href="/knowledge-base">Knowledge Base</Link><ChevronRight size={12} /><span>{article.category}</span><ChevronRight size={12} /><b>{article.cardTitle}</b></div><span className="kb-category">{article.category}</span><h1>{article.title}</h1><p>{article.description}</p><div className="kb-reading-meta"><span><Clock3 size={13} /> {article.readTime}</span><span><FileText size={13} /> Updated today</span></div></header>
    <div className="kb-reading-layout"><aside><b>ON THIS PAGE</b>{["Learning objective", "Core concept", ...article.sections.slice(0, 2).map((section) => section.title)].map((item, i) => <a key={item} className={i === 0 ? "active" : ""} href={`#kb-section-${i}`}>{item}</a>)}</aside><div className="kb-reading-content">
      <section id="kb-section-0"><h2>Learning objective</h2><p>{article.overview[0]}</p></section><section id="kb-section-1"><h2>Core concept</h2><p>{article.concept}</p></section>
      <section id="kb-section-2"><h2>{article.sections[0]?.title || "Key concepts"}</h2><p>{article.sections[0]?.description}</p><div className="kb-reading-checks"><div><h3><Check size={14} /> Preferred approach</h3>{article.keyPoints.slice(0, 3).map((point) => <p key={point}>• {point}</p>)}</div><div className="avoid"><h3><Check size={14} /> Remember</h3>{article.keyPoints.slice(3).concat(article.sections[0]?.takeaway || []).map((point) => <p key={point}>• {point}</p>)}</div></div></section>
      {article.sections.slice(1).map((section, i) => <section key={section.title} id={`kb-section-${i + 3}`}><h2>{section.title}</h2><p>{section.description}</p><p className="kb-example"><strong>Example:</strong> {section.example}</p><p className="kb-takeaway"><strong>Key point:</strong> {section.takeaway}</p></section>)}
      <nav className="kb-reading-nav"><Link href={`/knowledge-base/${previous.slug}`}><ArrowLeft size={14} /><span>Previous<br /><b>{previous.cardTitle}</b></span></Link><Link href={`/knowledge-base/${next.slug}`}><span>Next<br /><b>{next.cardTitle}</b></span><ArrowRight size={14} /></Link></nav>
    </div></div>
  </article></main>;
}
