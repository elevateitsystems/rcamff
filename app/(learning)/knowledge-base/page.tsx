"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { usePublished } from "@/lib/store/content";
import { useLearning } from "@/lib/store/learning";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";

export default function KnowledgeBasePage() {
  const articles = usePublished("articles");
  const user = useOptionalSessionUser();
  const learning = useLearning(user?.id ?? "guest");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const filters = useMemo(() => ["All", ...new Set(articles.map((article) => article.category)), ...(user ? ["Saved"] : [])], [articles, user]);
  const visible = useMemo(() => articles.filter((article) => {
    const text = `${article.title} ${article.category} ${article.summary} ${article.description}`.toLowerCase();
    const matchesFilter = filter === "All" || (filter === "Saved" ? learning.savedArticles.includes(article.slug) : article.category === filter);
    return (!query || text.includes(query.toLowerCase())) && matchesFilter;
  }), [articles, filter, learning.savedArticles, query]);

  return <div className="kb-home"><div className="kb-home-shell">
    <section className="kb-hero"><div className="kb-hero-copy"><span className="kb-eyebrow">KNOWLEDGE BASE</span><h1>Build Your Reporting<br />Knowledge.</h1><p>In-depth learning to build your radiographic reporting skills.</p><label className="kb-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search knowledge base..." aria-label="Search the knowledge base" /></label><div className="kb-filters">{filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div></div><Image src="/assets/students at study table.png" alt="" fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="kb-hero-image" /></section>
    <div className="kb-list-header"><b>{visible.length} article{visible.length === 1 ? "" : "s"}</b><span>Practical guides you can apply to your next report</span></div>
    <section className="kb-article-list">{visible.map((article, index) => <Link href={`/knowledge-base/${article.slug}`} className={`kb-article-card ${index === 0 && filter === "All" && !query ? "featured" : ""}`} key={article.slug}><Image src={article.image} alt="" width={88} height={62} /><span className="kb-article-copy"><b>{article.title}</b><p>{article.summary}</p><small><strong>{article.category}</strong><span><Clock3 size={12} />{article.readTime}</span></small></span><i><ArrowRight size={16} /></i></Link>)}{visible.length === 0 && <p className="kb-empty">{filter === "Saved" ? "You haven't saved any articles yet. Use “Save” on an article to keep it here." : "No articles found. Try another search or category."}</p>}</section>
    <p className="kb-footer-note">Keep your clinical knowledge current with short, practical guides.</p>
  </div></div>;
}
