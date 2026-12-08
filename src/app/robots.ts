import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Account pages and API routes have nothing for a search engine.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/account"] },
    sitemap: "https://www.goodnesscrafted.com/sitemap.xml",
  };
}
