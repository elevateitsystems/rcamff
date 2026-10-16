"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { useMemo, useState } from "react";

const articles = [
  { title: "Abnormal Reporting Phrases", category: "Clinical reporting", filter: "Reporting", description: "Use precise language to communicate abnormal radiographic findings.", readTime: "6 min read", image: "/assets/xray_white.png", href: "/knowledge-base/clear-impression" },
  { title: "Normal Chest Radiograph Anatomy", category: "Chest anatomy", filter: "Anatomy", description: "Build a reliable reference for normal appearances on a chest radiograph.", readTime: "8 min read", image: "/assets/chest_xray.png", href: "/knowledge-base/silhouette-sign" },
  { title: "Knee Alignment", category: "Image interpretation", filter: "Image quality", description: "Assess alignment systematically and describe it with confidence.", readTime: "5 min read", image: "/assets/xray_black.png", href: "/knowledge-base/technical-adequacy" },
  { title: "Degenerative Changes in the Spine", category: "Pathology", filter: "Pathology", description: "Recognise common degenerative features and report their significance.", readTime: "7 min read", image: "/assets/xray_white.png", href: "/knowledge-base/airspace-opacity" },
];
const filters = ["All", "Anatomy", "Pathology", "Reporting", "Image quality"];

export default function KnowledgeBasePage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => articles.filter((article) => {
    const text = `${article.title} ${article.category} ${article.description}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase())) && (filter === "All" || article.filter === filter);
  }), [filter, query]);

  return <main className="kb-home"><div className="kb-home-shell">
    <section className="kb-hero"><div className="kb-hero-copy"><span className="kb-eyebrow">KNOWLEDGE BASE</span><h1>Build Your Reporting<br />Knowledge.</h1><p>In-depth learning to build your radiographic reporting skills.</p><label className="kb-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search knowledge base..." /></label><div className="kb-filters">{filters.map((item) => <button type="button" key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div></div><Image src="/assets/students at study table.png" alt="Student studying radiography" fill priority className="kb-hero-image" /></section>
    <div className="kb-list-header"><b>{visible.length} articles</b><span>Recently updated&nbsp;⌄</span></div>
    <section className="kb-article-list">{visible.map((article, index) => <Link href={article.href} className={`kb-article-card ${index === 0 ? "featured" : ""}`} key={article.title}><Image src={article.image} alt="" width={88} height={62} /><span className="kb-article-copy"><b>{article.title}</b><p>{article.description}</p><small><strong>{article.category}</strong><span><Clock3 size={12} />{article.readTime}</span></small></span><i><ArrowRight size={16} /></i></Link>)}{visible.length === 0 && <p className="kb-empty">No articles found.</p>}</section>
    <p className="kb-footer-note">Keep your clinical knowledge current with short, practical guides.</p>
  </div></main>;
}
