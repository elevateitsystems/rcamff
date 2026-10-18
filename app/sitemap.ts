import type { MetadataRoute } from "next";
import { knowledgeArticles } from "@/app/(dashboard)/knowledge-base/articles";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://writexrayreports.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = ["", "/how-it-works", "/pricing", "/about", "/faq", "/support", "/toolkit", "/glossary", "/knowledge-base", "/terms", "/privacy", "/legal"];
  return [
    ...publicRoutes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 })),
    ...knowledgeArticles.map((article) => ({ url: `${siteUrl}/knowledge-base/${article.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${siteUrl}/glossary/shentons-line`, changeFrequency: "monthly" as const, priority: 0.6 },
  ];
}
