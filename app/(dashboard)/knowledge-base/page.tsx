import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Layers3,
  Search,
  Sparkles,
} from "lucide-react";
import { knowledgeArticles } from "./articles";

const categoryDescriptions: Record<string, string> = {
  "Clinical concepts": "Mechanism, context and injury patterns",
  "Chest anatomy": "Localisation and anatomical relationships",
  "Professional reporting": "Clear, clinically useful communication",
  "Clinical reasoning": "Repeatable interpretation frameworks",
  "Image quality": "Technique, artefact and adequacy",
  Pathology: "Pattern recognition and differentials",
  Terminology: "Accurate, professional language",
};

export default function KnowledgeBasePage() {
  const [featuredArticle, ...articles] = knowledgeArticles;

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <header className="overflow-hidden rounded-xl border border-white/[0.09] bg-surface/55 shadow-xl">
        <div className="relative px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">
                <BookOpen className="h-3.5 w-3.5" />
                Learning library
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Knowledge Base
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                Build stronger radiographic reasoning with focused guides on anatomy,
                pathology, image quality and professional reporting.
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-[320px]">
              <div className="rounded-lg border border-white/[0.08] bg-background/55 p-3">
                <p className="text-2xl font-black text-white">{knowledgeArticles.length}</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                  Learning guides
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-background/55 p-3">
                <p className="text-2xl font-black text-brand-300">{knowledgeArticles.length}</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                  Core topics
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="featured-heading" className="mt-4">
        <Link
          href={`/knowledge-base/${featuredArticle.slug}`}
          className="group grid overflow-hidden rounded-xl border border-white/[0.09] bg-surface/60 shadow-xl transition hover:border-brand-400/40 lg:grid-cols-[minmax(0,1fr)_430px]"
        >
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-400 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-background">
                Featured guide
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-300">
                {featuredArticle.category}
              </span>
            </div>
            <h2 id="featured-heading" className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {featuredArticle.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
              {featuredArticle.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-[11px] font-semibold text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5 text-brand-300" />
                {featuredArticle.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-300" />
                Practical examples included
              </span>
            </div>
            <span className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-bold text-brand-300">
              Read featured guide
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>

          <div className="relative min-h-64 overflow-hidden border-t border-white/[0.08] bg-background lg:min-h-[360px] lg:border-l lg:border-t-0">
            <Image
              src={featuredArticle.image}
              alt={featuredArticle.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 430px"
              className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface/40 via-transparent to-transparent lg:from-surface/70" />
            <div className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-background/85 px-3 py-2 backdrop-blur">
              <p className="text-[9px] font-bold uppercase tracking-wider text-white/40">Core idea</p>
              <p className="mt-0.5 text-xs font-semibold text-white">Connect the mechanism to the imaging pattern</p>
            </div>
          </div>
        </Link>
      </section>

      <section aria-labelledby="topics-heading" className="mt-4 rounded-xl border border-white/[0.09] bg-surface/45 p-4 shadow-xl sm:p-5">
        <div className="flex items-center gap-2">
          <Layers3 className="h-4 w-4 text-brand-300" />
          <h2 id="topics-heading" className="text-xs font-bold text-white">Browse by topic</h2>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
          {knowledgeArticles.map((article) => (
            <Link
              key={article.category}
              href={`/knowledge-base/${article.slug}`}
              className="rounded-lg border border-white/[0.08] bg-background/45 p-3 transition hover:border-brand-400/35 hover:bg-brand-400/[0.06]"
            >
              <p className="text-[11px] font-bold text-white">{article.category}</p>
              <p className="mt-1 text-[9px] leading-4 text-white/40">
                {categoryDescriptions[article.category]}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="all-guides-heading" className="mt-6">
        <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">Keep learning</p>
            <h2 id="all-guides-heading" className="mt-1 text-xl font-extrabold text-white">All learning guides</h2>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.08] bg-surface/55 px-3 py-2 text-[10px] text-white/40">
            <Search className="h-3.5 w-3.5 text-brand-300" />
            Explore the complete collection
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {articles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/knowledge-base/${article.slug}`}
              className="group flex min-h-64 flex-col rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-lg transition hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-surface/80 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                  {index % 2 === 0 ? <BookOpen className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white/35">
                  <Clock3 className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>
              <p className="mt-5 text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">
                {article.category}
              </p>
              <h3 className="mt-2 text-lg font-extrabold text-white transition-colors group-hover:text-brand-300">
                {article.cardTitle}
              </h3>
              <p className="mt-2 text-xs leading-5 text-white/50">{article.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-bold text-brand-300">
                Open guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
