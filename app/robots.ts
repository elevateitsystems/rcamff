import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://writexrayreports.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: ["/", "/toolkit", "/glossary", "/knowledge-base"], disallow: ["/student", "/dashboard", "/admin", "/workspace", "/profile", "/my-reports", "/cases", "/progress", "/settings", "/account", "/onboarding", "/subscription", "/checkout"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
