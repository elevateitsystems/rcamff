import type { MetadataRoute } from "next";
import { apiUrl } from "@/lib/api/config";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://writexrayreports.com";

// Published article and glossary slugs come from the backend (K1 / G1); if it is unreachable the
// sitemap still lists the static routes.
async function slugs(path: string, key: string): Promise<string[]> {
  try {
    const response = await fetch(apiUrl(path), { next: { revalidate: 3600 } });
    if (!response.ok) return [];
    const data = (await response.json()) as Record<string, { slug: string }[]>;
    return (data[key] ?? []).map((item) => item.slug);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publicRoutes = ["", "/how-it-works", "/pricing", "/about", "/support", "/toolkit", "/glossary", "/knowledge-base", "/terms", "/privacy", "/login", "/signup"];
  const [articles, terms] = await Promise.all([slugs("/knowledge-base", "articles"), slugs("/glossary", "terms")]);
  return [
    ...publicRoutes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 })),
    ...articles.map((slug) => ({ url: `${siteUrl}/knowledge-base/${slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...terms.map((slug) => ({ url: `${siteUrl}/glossary/${slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
