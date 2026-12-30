import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Public pages are open to every crawler, including AI search and answer engines (GPTBot, ClaudeBot,
// PerplexityBot, Google-Extended and the like): "*" covers them. Only the signed-in app and the API are closed off.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/", "/admin", "/dashboard", "/scan", "/history", "/fields", "/spread-map", "/profile"] },
    sitemap: new URL("/sitemap.xml", site.url).href,
  };
}
