import type { Metadata } from "next";
import { apiUrl } from "@/lib/api/config";
import { ArticleView } from "./ArticleView";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const response = await fetch(apiUrl(`/knowledge-base/${encodeURIComponent(slug)}`), { next: { revalidate: 3600 } });
    if (response.ok) {
      const article = (await response.json()) as { kbId: string; title: string; description: string };
      return { title: `${article.kbId} — ${article.title}`, description: article.description };
    }
  } catch {
    // fall through to the generic title
  }
  return { title: "Knowledge Base article" };
}

export default async function KnowledgeBaseArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticleView slug={slug} />;
}
