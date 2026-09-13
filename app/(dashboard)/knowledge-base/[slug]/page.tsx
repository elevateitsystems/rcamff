import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CarFront,
  CheckCircle2,
  ChevronRight,
  FileText,
  GitBranch,
  HeartPulse,
  Lightbulb,
  Minimize2,
  MoveHorizontal,
  RotateCw,
} from "lucide-react";
import { getKnowledgeArticle, knowledgeArticles } from "../articles";
import { ArticleFeedback, SaveArticleButton } from "./ArticleActions";

const conceptIcons = [CarFront, Minimize2, GitBranch, RotateCw, MoveHorizontal];

export function generateStaticParams() {
  return knowledgeArticles.map((article) => ({ slug: article.slug }));
}

export default async function KnowledgeBaseArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getKnowledgeArticle(slug);

  if (!article) notFound();

  const currentIndex = knowledgeArticles.findIndex((item) => item.slug === article.slug);
  const previousArticle = knowledgeArticles[(currentIndex - 1 + knowledgeArticles.length) % knowledgeArticles.length];
  const nextArticle = knowledgeArticles[(currentIndex + 1) % knowledgeArticles.length];
  const relatedArticles = knowledgeArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[9px] font-semibold text-white/35">
        <Link href="/knowledge-base" className="text-brand-300 transition hover:text-brand-400">
          Knowledge Base
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-brand-300">{article.category}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white/65">{article.cardTitle}</span>
      </nav>

      <header className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1.04fr)_minmax(380px,.96fr)]">
        <div className="flex min-w-0 flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
                {article.title}
              </h1>
              <p className="mt-3 max-w-3xl text-[11px] leading-5 text-white/55 sm:text-xs">
                {article.description}
              </p>
            </div>
            <SaveArticleButton />
          </div>

          <section className="mt-auto rounded-lg border border-brand-400/20 bg-brand-400/[0.06] p-4">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-400/25 bg-background/40 text-brand-300">
                <Lightbulb className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-[9px] font-black uppercase tracking-[0.14em] text-brand-300">High-yield concept</h2>
                <p className="mt-1 text-[10px] leading-4 text-white/60">{article.concept}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="relative min-h-60 overflow-hidden rounded-lg border border-white/[0.09] bg-surface shadow-xl sm:min-h-72 lg:min-h-[286px]">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent" />
        </div>
      </header>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_330px]">
        <article className="min-w-0">
          <nav aria-label="On this page" className="overflow-x-auto border-b border-white/[0.09]">
            <div className="flex min-w-max items-center gap-1">
              {[
                ["Overview", "#overview"],
                ["Key Points", "#key-points"],
                ["Examples", "#examples"],
                ["Clinical Relevance", "#clinical-relevance"],
                ["References", "#references"],
              ].map(([label, href], index) => (
                <a
                  key={label}
                  href={href}
                  className={`border-b-2 px-3 py-3 text-[9px] font-bold transition sm:px-5 ${
                    index === 0
                      ? "border-brand-400 text-brand-300"
                      : "border-transparent text-white/50 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <section id="overview" className="scroll-mt-6 border-b border-white/[0.07] py-5">
            <h2 className="sr-only">Overview</h2>
            <div className="space-y-3 text-[11px] leading-5 text-white/65">
              {article.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="key-points" className="scroll-mt-6 py-5">
            <h2 className="text-base font-extrabold text-white">
              {article.slug === "mechanisms-of-injury" ? "Common Mechanisms" : "Common Concepts"}
            </h2>

            <div className="mt-3 space-y-2.5">
              {article.sections.map((section, index) => {
                const ConceptIcon = conceptIcons[index % conceptIcons.length];

                return (
                  <section
                    key={section.title}
                    className="rounded-lg border border-white/[0.08] bg-surface/55 p-4 shadow-lg transition hover:border-brand-400/25"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-400/35 bg-background/45 text-brand-300">
                        <ConceptIcon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-xs font-extrabold capitalize text-white">{section.title}</h3>
                        <p className="mt-1 text-[10px] leading-4 text-white/55">{section.description}</p>
                        <p className="mt-1 text-[9px] leading-4 text-white/45">
                          <span className="font-bold text-brand-300">Examples: </span>
                          {section.example}
                        </p>
                        <p className="mt-0.5 text-[9px] leading-4 text-white/45">
                          <span className="font-bold text-brand-300">Common injuries: </span>
                          {section.takeaway}
                        </p>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          </section>

          <section id="clinical-relevance" className="scroll-mt-6 rounded-lg border border-brand-400/20 bg-brand-400/[0.06] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-400/25 bg-background/40 text-brand-300">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xs font-extrabold text-brand-300">Clinical Relevance</h2>
                <p className="mt-2 text-[10px] leading-5 text-white/55">
                  Always correlate this concept with the patient&apos;s symptoms, examination findings and radiographic appearances. A structured clinical approach improves the likelihood of identifying important injuries and producing a clear, useful report.
                </p>
              </div>
            </div>
          </section>

          <nav aria-label="Article pagination" className="mt-4 grid overflow-hidden rounded-lg border border-white/[0.08] bg-surface/45 sm:grid-cols-2">
            <Link
              href={`/knowledge-base/${previousArticle.slug}`}
              className="group flex items-center gap-3 p-4 transition hover:bg-brand-400/[0.05]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-brand-300 transition-transform group-hover:-translate-x-1" />
              <span>
                <span className="block text-[8px] font-bold uppercase tracking-wider text-white/35">Previous topic</span>
                <span className="mt-1 block text-[10px] font-bold text-white">{previousArticle.cardTitle}</span>
              </span>
            </Link>
            <Link
              href={`/knowledge-base/${nextArticle.slug}`}
              className="group flex items-center justify-end gap-3 border-t border-white/[0.08] p-4 text-right transition hover:bg-brand-400/[0.05] sm:border-l sm:border-t-0"
            >
              <span>
                <span className="block text-[8px] font-bold uppercase tracking-wider text-white/35">Next topic</span>
                <span className="mt-1 block text-[10px] font-bold text-white">{nextArticle.cardTitle}</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-300 transition-transform group-hover:translate-x-1" />
            </Link>
          </nav>
        </article>

        <aside className="space-y-3 xl:sticky xl:top-6">
          <section className="rounded-lg border border-white/[0.08] bg-surface/55 p-4 shadow-lg">
            <h2 className="flex items-center gap-2 text-[11px] font-extrabold text-white">
              <CheckCircle2 className="h-4 w-4 text-brand-300" />
              Key Points
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[9px] leading-4 text-white/60">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <section id="examples" className="scroll-mt-6 rounded-lg border border-white/[0.08] bg-surface/55 p-4 shadow-lg">
            <h2 className="text-[11px] font-extrabold text-white">Examples in Practice</h2>
            <div className="mt-2 divide-y divide-white/[0.07]">
              {article.examples.map((example, index) => (
                <Link
                  key={example}
                  href="/cases"
                  className="group flex items-center justify-between gap-3 py-2.5"
                >
                  <span>
                    <span className="block text-[9px] font-bold text-white">Case {String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-0.5 block text-[8px] leading-3 text-white/45">{example}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-300 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
            <Link href="/cases" className="mt-2 inline-flex items-center gap-1 text-[8px] font-bold text-brand-300">
              View all related cases <ArrowRight className="h-3 w-3" />
            </Link>
          </section>

          <section id="references" className="scroll-mt-6 rounded-lg border border-white/[0.08] bg-surface/55 p-4 shadow-lg">
            <h2 className="text-[11px] font-extrabold text-white">Related Topics</h2>
            <div className="mt-2 divide-y divide-white/[0.07]">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/knowledge-base/${related.slug}`}
                  className="group flex items-center gap-2.5 py-2 text-[9px] font-semibold text-white/55 transition hover:text-brand-300"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 text-white/35 group-hover:text-brand-300" />
                  {related.cardTitle}
                </Link>
              ))}
            </div>
          </section>

          <ArticleFeedback />
        </aside>
      </div>
    </main>
  );
}
