import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://writexrayreports.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: ["/", "/toolkit", "/glossary", "/knowledge-base"], disallow: ["/dashboard/", "/admin/", "/workspace/", "/profile", "/my-reports", "/cases/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
