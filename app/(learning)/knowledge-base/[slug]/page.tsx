import type { Metadata } from "next";
import { getKnowledgeArticle } from "@/lib/content/knowledge-base";
import { ArticleView } from "./ArticleView";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = getKnowledgeArticle((await params).slug);
  return article ? { title: `${article.kbId} — ${article.title}`, description: article.description } : { title: "Knowledge Base article" };
}

export default async function KnowledgeBaseArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticleView slug={slug} />;
}
