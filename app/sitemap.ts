import type { MetadataRoute } from "next";
import { knowledgeArticles } from "@/lib/content/knowledge-base";
import { glossaryTerms } from "@/lib/content/glossary";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://writexrayreports.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = ["", "/how-it-works", "/pricing", "/about", "/support", "/toolkit", "/glossary", "/knowledge-base", "/terms", "/privacy", "/login", "/signup"];
  return [
    ...publicRoutes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 })),
    ...knowledgeArticles.map((article) => ({ url: `${siteUrl}/knowledge-base/${article.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...glossaryTerms.map((term) => ({ url: `${siteUrl}/glossary/${term.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
