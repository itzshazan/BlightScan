// Shared SEO helpers: page metadata and schema.org JSON-LD.
// Everything marked up here must also be visible on the page (Google's structured-data rule),
// so builders take the same data the page renders.
import type { Metadata } from "next";
import { site } from "./site";

export const abs = (path = "/") => new URL(path, site.url).href;

/** "18 October 2026" -> "2026-10-18" */
export const isoDate = (text: string) => new Date(`${text} 12:00 UTC`).toISOString().slice(0, 10);

export const SITE_DESCRIPTION =
  "Free tomato blight detector: upload a leaf photo to check for early or late blight, get a confidence score, treatment steps and a 7-day spread forecast from local weather.";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Skip the " · BlightScan" suffix when the title already carries the brand. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  modified?: string;
}

/**
 * Title, description, canonical, Open Graph and Twitter in one go. A page's own `openGraph` replaces the
 * layout's wholesale, so every page needs the full set. The preview image comes from app/opengraph-image.tsx.
 */
const SHARE_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "BlightScan: tomato blight detection from a leaf photo" };

export function pageMeta({ title, description, path, absoluteTitle, type = "website", modified }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
      ...(type === "article" && modified ? { modifiedTime: modified } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [SHARE_IMAGE.url] },
  };
}

// ---- JSON-LD builders ---------------------------------------------------------------------------
const ctx = "https://schema.org";

export const organizationLd = () => ({
  "@context": ctx,
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: site.name,
  url: site.url,
  logo: abs("/brand/blightscan-mark.png"),
  description: "BlightScan is a free tomato blight detection web app built as a B.Tech CSE (AI & ML) project at Manav Rachna University, India.",
  parentOrganization: { "@type": "CollegeOrUniversity", name: site.university, address: site.universityAddress },
  sameAs: [site.github],
});

export const websiteLd = () => ({
  "@context": ctx,
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: site.name,
  url: site.url,
  description: SITE_DESCRIPTION,
  inLanguage: "en-IN",
  publisher: { "@id": abs("/#organization") },
});

export const webAppLd = () => ({
  "@context": ctx,
  "@type": "WebApplication",
  "@id": abs("/#app"),
  name: site.name,
  url: site.url,
  description: SITE_DESCRIPTION,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any device with a web browser",
  inLanguage: "en-IN",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  audience: { "@type": "Audience", audienceType: "Tomato growers" },
  featureList: [
    "Diagnoses a tomato leaf photo as Healthy, Early Blight or Late Blight",
    "Confidence score and estimate of how much of the leaf is affected",
    "7-day blight spread-risk forecast from local weather data",
    "Treatment and prevention guidance",
  ],
  publisher: { "@id": abs("/#organization") },
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": ctx,
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": ctx,
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});

export const articleLd = (a: { headline: string; description: string; path: string; modified: string; image?: string }) => ({
  "@context": ctx,
  "@type": "Article",
  headline: a.headline,
  description: a.description,
  mainEntityOfPage: abs(a.path),
  url: abs(a.path),
  datePublished: a.modified,
  dateModified: a.modified,
  inLanguage: "en-IN",
  ...(a.image ? { image: a.image } : {}),
  author: { "@type": "Organization", name: "BlightScan project team", url: site.url },
  publisher: { "@id": abs("/#organization") },
});
