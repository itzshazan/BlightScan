import type { MetadataRoute } from "next";
import { diseases } from "@/lib/diseases";
import { guides } from "@/lib/guides";
import { abs, isoDate } from "@/lib/seo";
import { site } from "@/lib/site";

// lastModified is only given where it is known (a guide's `updated`, the disease pages' "Updated on" date):
// a made-up or always-today date teaches Google to ignore it.
export default function sitemap(): MetadataRoute.Sitemap {
  const diseaseUpdated = isoDate(site.legalUpdated);
  return [
    { url: abs("/"), priority: 1 },
    { url: abs("/guides"), priority: 0.8 },
    ...guides.map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: g.updated, priority: 0.8 })),
    { url: abs("/diseases"), priority: 0.8 },
    ...diseases.map((d) => ({ url: abs(`/diseases/${d.slug}`), lastModified: diseaseUpdated, priority: 0.8 })),
    { url: abs("/how-it-works"), priority: 0.6 },
    { url: abs("/about"), priority: 0.5 },
    { url: abs("/contact"), priority: 0.3 },
  ];
}
