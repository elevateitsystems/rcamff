"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, BookMarked, BookOpen, ChevronRight, Clock3, ExternalLink, FlaskConical, Lightbulb, ListChecks, Microscope, Quote, Scale, Stethoscope, Target, XCircle } from "lucide-react";
import { getKnowledgeArticle, type KnowledgeArticle } from "@/lib/content/knowledge-base";
import { usePublished, usePublishedQuery } from "@/lib/store/content";
import { recordLearning } from "@/lib/store/learning";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { BookmarkButton } from "@/app/components/ui/BookmarkButton";
import { Chip } from "@/app/components/ui/Primitives";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

interface NavSection { id: string; label: string }

function SectionCard({ id, icon: Icon, title, children, tone = "default" }: { id: string; icon: React.ComponentType<{ className?: string }>; title: string; children: ReactNode; tone?: "default" | "brand" | "amber" }) {
  const border = tone === "brand" ? "border-brand-400/50 bg-brand-400/[0.06]" : tone === "amber" ? "border-amber-400/50 bg-amber-400/[0.06]" : "border-border-subtle bg-surface";
  const icon = tone === "amber" ? "bg-amber-400/15 text-amber-300" : "bg-brand-400/15 text-brand-400";
  return (
    <section id={id} className={`scroll-mt-24 rounded-xl border p-5 sm:p-6 ${border}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="flex items-center gap-3 text-lg font-bold text-white"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${icon}`}><Icon className="h-5 w-5" /></span>{title}</h2>
      <div className="mt-4 text-sm leading-7 text-white/80">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return <ul className="space-y-2">{items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />{item}</li>)}</ul>;
}

function buildNav(article: KnowledgeArticle, hasCases: boolean, hasLearning: boolean): NavSection[] {
  const nav: NavSection[] = [];
  const add = (condition: unknown, id: string, label: string) => { if (condition) nav.push({ id, label }); };
  add(article.learningObjective.length, "learning-objective", "Learning Objective");
  add(article.coreConcept, "core-concept", "Core Concept");
  add(article.definition, "definition", "Definition");
  add(article.causes && (article.causes.intro || article.causes.points.length), "causes", "What Causes the Changes?");
  add(article.normalAppearance?.length, "normal-appearance", "Normal Radiographic Appearance");
  add(article.regionInfo?.length, "region-information", "Region-Specific Information");
  add(article.comparison && article.comparison.rows.length, "comparison", article.comparison?.title ?? "Comparison");
  add(article.keyPoints?.length || article.sections?.length, "key-concepts", "Key Concepts");
  add(article.assessment?.length, "assessment", "Radiographic Assessment");
  add(article.reportingExamples?.length, "reporting-examples", "Professional Reporting Examples");
  add(article.commonErrors?.length, "common-errors", "Common Student Errors");
  add(article.pearl, "pearl", "Radiographic Pearl");
  add(article.practice || hasCases, "practice", "Put This Into Practice");
  add(hasLearning, "related-learning", "Related Learning");
  add(true, "evidence", "Evidence & Further Reading");
  return nav;
}

export function ArticleView({ slug }: { slug: string }) {
  const articlesQuery = usePublishedQuery("articles");
  const articles = usePublished("articles");
  const hydrated = !articlesQuery.loading;
  const cases = usePublished("cases");
  const glossary = usePublished("glossary");
  const user = useOptionalSessionUser();
  const article = getKnowledgeArticle(slug, articles);
  const [active, setActive] = useState("");

  useEffect(() => {
    if (user && article) recordLearning({ kind: "article", ref: article.slug, label: article.title });
  }, [article, user]);

  const relatedCases = useMemo(() => (article?.relatedCases ?? []).map((id) => cases.find((item) => item.id === id)).filter((item): item is NonNullable<typeof item> => Boolean(item)), [article, cases]);
  const relatedArticles = useMemo(() => (article?.relatedArticles ?? []).map((ref) => getKnowledgeArticle(ref, articles)).filter((item): item is KnowledgeArticle => Boolean(item) && item?.slug !== article?.slug), [article, articles]);
  const relatedTerms = useMemo(() => (article?.relatedGlossary ?? []).map((ref) => glossary.find((term) => term.slug === ref)).filter((item): item is NonNullable<typeof item> => Boolean(item)), [article, glossary]);
  const hasLearning = relatedArticles.length > 0 || relatedTerms.length > 0;
  const nav = useMemo(() => (article ? buildNav(article, relatedCases.length > 0, hasLearning) : []), [article, hasLearning, relatedCases.length]);

  // Highlight the section currently in view in the "On this page" list.
  useEffect(() => {
    if (!nav.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-90px 0px -65% 0px" });
    nav.forEach((item) => { const element = document.getElementById(item.id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [nav]);

  if (!article) {
    return <div className="kb-reading-page"><div className="mx-auto max-w-xl rounded-xl border border-border-subtle bg-surface p-10 text-center">{!hydrated && <BrandLoader label="Loading article" />}{hydrated && <><h1 className="text-2xl font-bold">{articlesQuery.error && !articlesQuery.data ? "Article unavailable" : "Article not found"}</h1><p className="mt-2 text-sm text-white/60">{articlesQuery.error && !articlesQuery.data ? "We couldn't load the Knowledge Base. Please refresh the page." : "This article has been removed or is not yet published."}</p><Link href="/knowledge-base" className="mt-5 inline-flex text-sm font-semibold text-brand-400">Browse the Knowledge Base →</Link></>}</div></div>;
  }

  const index = articles.findIndex((item) => item.slug === article.slug);
  const previous = articles[(index - 1 + articles.length) % articles.length];
  const next = articles[(index + 1) % articles.length];
  const signedIn = !!user;

  return (
    <div className="kb-reading-page">
      <div className="mx-auto w-full max-w-6xl">
        <header className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            <Link href="/knowledge-base" className="font-semibold text-brand-400 hover:text-brand-300">Knowledge Base</Link><ChevronRight className="h-3 w-3" /><span>{article.category}</span><ChevronRight className="h-3 w-3" /><span className="text-white/80">{article.kbId}</span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Chip tone="brand">{article.kbId}</Chip><Chip>{article.category}</Chip><Chip>{article.region}</Chip><Chip>{article.knowledgeType}</Chip>
            {article.examRelevance === "High" && <Chip tone="exam">High exam relevance</Chip>}
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{article.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-white/70">{article.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-white/55">
            <span className="flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> {article.readTime}</span>
            <span>{article.subcategory}</span>
            <BookmarkButton kind="article" slug={article.slug} label={article.title} />
          </div>
          {article.demo && <p className="mt-5 flex items-start gap-2 rounded-lg border border-sky-400/30 bg-sky-400/[0.06] px-3 py-2.5 text-xs leading-5 text-sky-100/85"><FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />Demonstration content: written to show the article layout. It is not approved clinical guidance and will be replaced by the client&apos;s Knowledge Base document.</p>}
        </header>

        <div className="mt-5 grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <details className="rounded-xl border border-border-subtle bg-surface lg:open:block" open>
              <summary className="cursor-pointer list-none px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-brand-400 lg:cursor-default">On this page</summary>
              <ol className="max-h-[60vh] overflow-y-auto border-t border-border-subtle p-2 text-xs">
                {nav.map((item) => <li key={item.id}><a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined} className={`block rounded-md border-l-2 px-3 py-2 transition ${active === item.id ? "border-brand-400 bg-brand-400/10 font-semibold text-brand-300" : "border-transparent text-white/60 hover:text-white"}`}>{item.label}</a></li>)}
              </ol>
            </details>
          </aside>

          <article className="min-w-0 space-y-4">
            {article.learningObjective.length > 0 && <SectionCard id="learning-objective" icon={Target} title="Learning Objective" tone="brand"><Bullets items={article.learningObjective} /></SectionCard>}
            {article.coreConcept && <SectionCard id="core-concept" icon={Lightbulb} title="Core Concept"><p className="text-base leading-8 text-white/90">{article.coreConcept}</p></SectionCard>}
            {article.definition && <SectionCard id="definition" icon={BookOpen} title="Definition"><p>{article.definition}</p></SectionCard>}

            {article.causes && (article.causes.intro || article.causes.points.length > 0) && (
              <SectionCard id="causes" icon={Microscope} title="What Causes the Changes?">
                <p>{article.causes.intro}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">{article.causes.points.map((point, index) => <li key={point} className="flex gap-3 rounded-lg border border-border-subtle bg-background p-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-400/15 text-[11px] font-bold text-brand-300">{index + 1}</span><span>{point}</span></li>)}</ul>
              </SectionCard>
            )}

            {article.normalAppearance && article.normalAppearance.length > 0 && <SectionCard id="normal-appearance" icon={Stethoscope} title="Normal Radiographic Appearance"><Bullets items={article.normalAppearance} /></SectionCard>}

            {article.regionInfo && article.regionInfo.length > 0 && (
              <SectionCard id="region-information" icon={ListChecks} title="Region-Specific Information">
                <div className="grid gap-3 md:grid-cols-2">{article.regionInfo.map((region) => <div key={region.region} className="rounded-lg border border-border-subtle bg-background p-4"><h3 className="text-sm font-bold text-brand-300">{region.region}</h3><ul className="mt-2 space-y-2 text-[13px] leading-6">{region.points.map((point) => <li key={point} className="flex gap-2"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />{point}</li>)}</ul></div>)}</div>
              </SectionCard>
            )}

            {article.comparison && article.comparison.rows.length > 0 && (
              <SectionCard id="comparison" icon={Scale} title={article.comparison.title}>
                <div className="hidden grid-cols-[150px_1fr_1fr] gap-3 text-[11px] font-bold uppercase tracking-wider md:grid"><span /><span className="rounded-md bg-brand-400/15 px-3 py-2 text-brand-300">{article.comparison.leftLabel}</span><span className="rounded-md bg-amber-400/15 px-3 py-2 text-amber-200">{article.comparison.rightLabel}</span></div>
                <div className="mt-3 space-y-3">{article.comparison.rows.map((row) => (
                  <div key={row.feature} className="grid gap-2 md:grid-cols-[150px_1fr_1fr] md:gap-3">
                    <p className="text-xs font-bold text-white md:pt-3">{row.feature}</p>
                    <div className="rounded-lg border border-brand-400/30 bg-brand-400/[0.05] p-3 text-[13px] leading-6"><p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-brand-300 md:hidden">{article.comparison?.leftLabel}</p>{row.left}</div>
                    <div className="rounded-lg border border-amber-400/30 bg-amber-400/[0.05] p-3 text-[13px] leading-6"><p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-amber-200 md:hidden">{article.comparison?.rightLabel}</p>{row.right}</div>
                  </div>
                ))}</div>
              </SectionCard>
            )}

            {((article.keyPoints?.length ?? 0) > 0 || (article.sections?.length ?? 0) > 0) && (
              <SectionCard id="key-concepts" icon={ListChecks} title="Key Concepts">
                {article.keyPoints && article.keyPoints.length > 0 && <Bullets items={article.keyPoints} />}
                {article.sections && article.sections.length > 0 && <div className="mt-4 grid gap-3 md:grid-cols-2">{article.sections.map((section) => <div key={section.title} className="rounded-lg border border-border-subtle bg-background p-4"><h3 className="text-sm font-bold text-white">{section.title}</h3><p className="mt-1 text-[13px] leading-6">{section.description}</p><p className="mt-2 text-xs leading-5 text-white/60"><b className="text-brand-300">Example:</b> {section.example}</p><p className="mt-1 text-xs leading-5 text-white/60"><b className="text-brand-300">Key point:</b> {section.takeaway}</p></div>)}</div>}
              </SectionCard>
            )}

            {article.assessment && article.assessment.length > 0 && (
              <SectionCard id="assessment" icon={ListChecks} title="Radiographic Assessment">
                <ol className="space-y-3">{article.assessment.map((step, index) => <li key={step.title} className="flex gap-4 rounded-lg border border-border-subtle bg-background p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500 text-sm font-bold text-background">{index + 1}</span><div><h3 className="text-sm font-bold text-white">{step.title}</h3><p className="mt-1 text-[13px] leading-6">{step.detail}</p></div></li>)}</ol>
              </SectionCard>
            )}

            {article.reportingExamples && article.reportingExamples.length > 0 && (
              <SectionCard id="reporting-examples" icon={Quote} title="Professional Reporting Examples">
                <div className="space-y-3">{article.reportingExamples.map((example) => <figure key={example.label} className="rounded-lg border-l-4 border-brand-400 bg-background p-4"><figcaption className="text-[11px] font-bold uppercase tracking-wider text-brand-300">{example.label}</figcaption><blockquote className="mt-1.5 text-[13px] italic leading-6 text-white/85">“{example.text}”</blockquote></figure>)}</div>
                {article.demo && <p className="mt-3 text-[11px] text-white/45">Example wording for teaching only — not a template to copy into your own reports.</p>}
              </SectionCard>
            )}

            {article.commonErrors && article.commonErrors.length > 0 && (
              <SectionCard id="common-errors" icon={AlertTriangle} title="Common Student Errors">
                <ul className="grid gap-3 sm:grid-cols-2">{article.commonErrors.map((error) => <li key={error} className="flex gap-3 rounded-lg border border-red-400/25 bg-red-400/[0.05] p-3 text-[13px] leading-6"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />{error}</li>)}</ul>
              </SectionCard>
            )}

            {article.pearl && <SectionCard id="pearl" icon={Lightbulb} title="Radiographic Pearl" tone="amber"><p className="text-base leading-8 text-amber-50/95">{article.pearl}</p></SectionCard>}

            {(article.practice || relatedCases.length > 0) && (
              <SectionCard id="practice" icon={Target} title="Put This Into Practice" tone="brand">
                {article.practice && <p>{article.practice}</p>}
                {relatedCases.length > 0 && (
                  <div className="mt-4 grid gap-3 md:grid-cols-2">{relatedCases.map((item) => (
                    <div key={item.id} className="flex flex-col rounded-lg border border-border-subtle bg-background p-4">
                      <div className="flex flex-wrap items-center gap-1.5"><Chip tone="brand">{item.code}</Chip><Chip>{item.region}</Chip></div>
                      <h3 className="mt-2 text-sm font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-white/60">{item.subtitle}</p>
                      <Link href={signedIn ? `/cases/${item.id}` : `/login?redirectTo=${encodeURIComponent(`/cases/${item.id}`)}`} className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-bold text-background transition hover:brightness-110">Practise This Case <ArrowRight className="h-3.5 w-3.5" /></Link>
                    </div>
                  ))}</div>
                )}
                {!signedIn && relatedCases.length > 0 && <p className="mt-3 text-[11px] text-white/50">Practice cases need a free account — you&apos;ll be asked to log in.</p>}
              </SectionCard>
            )}

            {hasLearning && (
              <SectionCard id="related-learning" icon={BookMarked} title="Related Learning">
                {relatedArticles.length > 0 && <><h3 className="text-xs font-bold uppercase tracking-wider text-white/50">Related articles</h3><ul className="mt-2 grid gap-2 sm:grid-cols-2">{relatedArticles.map((item) => <li key={item.slug}><Link href={`/knowledge-base/${item.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background p-3 transition hover:border-brand-400"><span><span className="block text-[10px] font-bold uppercase tracking-wider text-brand-400">{item.kbId}</span><span className="block text-sm font-semibold text-white">{item.title}</span></span><span className="shrink-0 text-xs font-bold text-brand-400">Read Article →</span></Link></li>)}</ul></>}
                {relatedTerms.length > 0 && <><h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-white/50">Glossary terms</h3><ul className="mt-2 grid gap-2 sm:grid-cols-2">{relatedTerms.map((term) => <li key={term.slug}><Link href={`/glossary/${term.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background p-3 transition hover:border-brand-400"><span className="text-sm font-semibold text-white">{term.term}</span><span className="shrink-0 text-xs font-bold text-brand-400">View Glossary Definition →</span></Link></li>)}</ul></>}
              </SectionCard>
            )}

            <SectionCard id="evidence" icon={BookOpen} title="Evidence & Further Reading">
              {article.references.length === 0 ? <p className="text-white/55">No references have been added for this article yet.</p> : (
                <ul className="space-y-3">{article.references.map((reference) => (
                  <li key={reference.title} className="rounded-lg border border-border-subtle bg-background p-4">
                    <div className="flex flex-wrap items-center gap-2"><p className="text-sm font-semibold text-white">{reference.title}</p>{reference.example && <Chip tone="warn">Example only</Chip>}</div>
                    {(reference.author || reference.year) && <p className="mt-1 text-xs text-white/55">{[reference.author, reference.year].filter(Boolean).join(" · ")}</p>}
                    {reference.url ? <a href={reference.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-400 hover:text-brand-300">Open source <ExternalLink className="h-3.5 w-3.5" /></a> : <p className="mt-2 text-[11px] text-white/40">No link available.</p>}
                  </li>
                ))}</ul>
              )}
              {article.references.some((reference) => reference.example) && <p className="mt-3 text-[11px] text-white/45">Demonstration references are placeholders and are not real citations for this article.</p>}
            </SectionCard>

            <nav aria-label="Article navigation" className="grid gap-3 pt-2 sm:grid-cols-3">
              <Link href={`/knowledge-base/${previous.slug}`} className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition hover:border-brand-400"><ArrowLeft className="h-4 w-4 shrink-0 text-brand-400" /><span className="min-w-0"><span className="block text-[10px] font-bold uppercase tracking-wider text-white/45">Previous article</span><span className="block truncate text-sm font-semibold">{previous.title}</span></span></Link>
              <Link href="/knowledge-base" className="flex items-center justify-center gap-2 rounded-xl border border-brand-400/50 bg-brand-400/10 p-4 text-sm font-bold text-brand-300 transition hover:bg-brand-400/20">Back to Knowledge Base</Link>
              <Link href={`/knowledge-base/${next.slug}`} className="flex items-center justify-end gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-right transition hover:border-brand-400"><span className="min-w-0"><span className="block text-[10px] font-bold uppercase tracking-wider text-white/45">Next article</span><span className="block truncate text-sm font-semibold">{next.title}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-brand-400" /></Link>
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
}
