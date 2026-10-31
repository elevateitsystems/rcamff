"use client";

import Link from "next/link";
import { ArrowRight, BookmarkX, BookOpen, LibraryBig } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { toast } from "@/app/components/ui/Toast";
import { usePublished } from "@/lib/store/content";
import { toggleSaved, useLearning } from "@/lib/store/learning";
import { Card, CardHead } from "./ProfileCard";

export function SavedTab() {
  const user = useSessionUser();
  const learning = useLearning(user.id);
  const articles = usePublished("articles");
  const terms = usePublished("glossary");
  const savedArticles = learning.savedArticles.map((slug) => articles.find((item) => item.slug === slug)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const savedTerms = learning.savedGlossary.map((slug) => terms.find((item) => item.slug === slug)).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const unsave = (kind: "article" | "glossary", slug: string, label: string) => {
    toggleSaved(user.id, kind, slug);
    toast(`Removed “${label}” from saved content.`, "info");
  };

  return (
    <div className="pf-grid pf-overview">
      <Card>
        <CardHead icon={LibraryBig} title="Saved Knowledge Base articles" hint={`${savedArticles.length} saved`} action={<Link href="/knowledge-base" className="pf-link">Browse <ArrowRight size={14} /></Link>} />
        {savedArticles.length ? (
          <ul className="pf-list">{savedArticles.map((article) => (
            <li key={article.slug} className="pf-row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
              <Link href={`/knowledge-base/${article.slug}`} style={{ minWidth: 0 }}><b>{article.title}</b><small>{article.category} · {article.readTime}</small></Link>
              <button type="button" onClick={() => unsave("article", article.slug, article.title)} className="pf-btn secondary sm" aria-label={`Remove ${article.title} from saved`}><BookmarkX size={14} /> Remove</button>
            </li>
          ))}</ul>
        ) : <p className="pf-note" style={{ marginTop: 16 }}>No saved articles yet. Use “Save” on any Knowledge Base article.</p>}
      </Card>
      <Card>
        <CardHead icon={BookOpen} title="Saved Glossary entries" hint={`${savedTerms.length} saved`} action={<Link href="/glossary" className="pf-link">Browse <ArrowRight size={14} /></Link>} />
        {savedTerms.length ? (
          <ul className="pf-list">{savedTerms.map((term) => (
            <li key={term.slug} className="pf-row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
              <Link href={`/glossary/${term.slug}`} style={{ minWidth: 0 }}><b>{term.term}</b><small>{term.category} · {term.bodyRegion}</small></Link>
              <button type="button" onClick={() => unsave("glossary", term.slug, term.term)} className="pf-btn secondary sm" aria-label={`Remove ${term.term} from saved`}><BookmarkX size={14} /> Remove</button>
            </li>
          ))}</ul>
        ) : <p className="pf-note" style={{ marginTop: 16 }}>No saved terms yet. Use “Save” on any Glossary entry.</p>}
      </Card>
    </div>
  );
}
