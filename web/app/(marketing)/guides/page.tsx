import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { diseases } from "@/lib/diseases";
import { formatDate } from "@/lib/format";
import { guides } from "@/lib/guides";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Tomato Blight Guides: Identify, Treat and Forecast Blight",
  description: "Plain-language guides for tomato growers: how to identify tomato leaf diseases, treat early and late blight, detect blight from a photo and read blight weather.",
  path: "/guides",
  absoluteTitle: true,
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <section className="bg-sunken">
        <div className="container py-14 md:py-20">
          <p className="eyebrow">Guides</p>
          <h1 className="display-1 mt-5 max-w-[16ch]">Tomato blight guides</h1>
          <p className="lead mt-6 max-w-[48ch]">
            Short, practical answers on identifying tomato leaf diseases, treating early and late blight, and reading the weather that spreads them.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ul className="grid gap-5 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="card group flex h-full flex-col p-8 transition-shadow hover:shadow-xl">
                  <h2 className="title-card">{g.title}</h2>
                  <p className="mt-3 text-muted">{g.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-medium">
                    Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-3 text-sm text-muted">Updated {formatDate(g.updated)}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="display-2 mt-20">Disease library</h2>
          <p className="mt-4 max-w-2xl text-muted">Symptoms, causes, treatment and prevention for the two blights BlightScan detects.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {diseases.map((d) => (
              <li key={d.slug}>
                <Link href={`/diseases/${d.slug}`} className="card group flex h-full flex-col p-7 hover:shadow-xl">
                  <h3 className="title-card">{d.name} on tomatoes</h3>
                  <p className="mt-1 text-sm italic text-muted">{d.pathogen}</p>
                  <p className="mt-3 text-muted">{d.shortSymptom}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
