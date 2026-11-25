import type { MetadataRoute } from "next";
import { diseases } from "@/lib/diseases";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = ["/", "/diseases", "/how-it-works", "/about"];
  const diseasePages = diseases.map(({ slug }) => "/diseases/" + slug);
  return [...publicPages, ...diseasePages].map((pathname) => ({ url: new URL(pathname, site.url).href }));
}
