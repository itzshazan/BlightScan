import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ScanCTA } from "@/components/auth-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Faq } from "@/components/ui/accordion";
import { Crumbs } from "@/components/ui/misc";
import { guides, getGuide } from "@/lib/guides";
import { sources } from "@/lib/diseases";
import { articleLd, breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { formatDate } from "@/lib/format";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Params) {
  const g = getGuide(params.slug);
  if (!g) return {};
  return pageMeta({ title: g.metaTitle, description: g.description, path: `/guides/${g.slug}`, type: "article", modified: g.updated });
}

export default function GuidePage({ params }: Params) {
  const g = getGuide(params.slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const related = g.related.map((s) => getGuide(s)!).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          articleLd({ headline: g.title, description: g.description, path, modified: g.updated }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: g.title, path },
          ]),
          faqLd(g.faqs),
        ]}
      />

      <section className="bg-sunken">
        <div className="container py-10 md:py-14">
          <Crumbs items={[{ label: "Guides", href: "/guides" }, { label: g.metaTitle }]} />
          <header className="mt-4 max-w-3xl">
            <h1 className="display-2">{g.title}</h1>
            <p className="mt-5 text-sm text-muted">
              Written by the <span className="font-medium text-ink">BlightScan project team</span> · Updated {formatDate(g.updated)}
            </p>
            {/* The direct answer comes first: it is the passage search engines and AI assistants quote. */}
            <div className="mt-8 rounded-card border border-accent/25 bg-surface p-6 md:p-7">
              <p className="eyebrow">Quick answer</p>
              <p className="mt-3 text-[18px] leading-relaxed">{g.quickAnswer}</p>
            </div>
          </header>
        </div>
      </section>

      <article className="pb-24 pt-14 md:pt-20">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-[1fr_300px]">
            <div className="min-w-0 max-w-[760px] space-y-14 text-[17px] leading-relaxed">
              {g.sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <h2 className="rule-h2">{s.heading}</h2>
                  {s.paragraphs?.map((p) => (
                    <p key={p} className="mt-5">
                      {p}
                    </p>
                  ))}
                  {s.table && (
                    <div className="mt-6 overflow-x-auto rounded-2xl border border-line/15">
                      <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                        <thead className="bg-sunken">
                          <tr>
                            {s.table.head.map((h) => (
                              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line/10">
                          {s.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, i) => (
                                <td key={i} className={i === 0 ? "px-4 py-3 font-medium" : "px-4 py-3 text-muted"}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {s.bullets && (
                    <ul className="mt-5 space-y-3">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.steps && (
                    <ol className="mt-5 space-y-3">
                      {s.steps.map((step, i) => (
                        <li key={step} className="flex gap-3">
                          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              ))}

              <section id="faq" className="scroll-mt-24">
                <h2 className="rule-h2">Frequently asked questions</h2>
                <div className="mt-6">
                  <Faq items={g.faqs} />
                </div>
              </section>

              {related.length > 0 && (
                <section id="related" className="scroll-mt-24">
                  <h2 className="rule-h2">Keep reading</h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link href={`/guides/${r.slug}`} className="card group flex h-full items-start justify-between gap-4 p-5 hover:shadow-lg">
                          <span className="font-medium">{r.title}</span>
                          <ArrowRight className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[15px] text-muted">
                    Or read the symptom guides for{" "}
                    <Link href="/diseases/early-blight" className="text-accent hover:underline">
                      early blight
                    </Link>{" "}
                    and{" "}
                    <Link href="/diseases/late-blight" className="text-accent hover:underline">
                      late blight
                    </Link>
                    .
                  </p>
                </section>
              )}

              <section id="sources" className="scroll-mt-24">
                <h2 className="rule-h2">Sources and further reading</h2>
                <ul className="mt-5 space-y-2 text-[15px]">
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                        {s.title} ↗
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex gap-2 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  Decision support only. Confirm with your local KVK or agriculture extension officer before treating.
                </p>
              </section>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <nav aria-label="On this page">
                  <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">On this page</p>
                  <ul className="mt-4 space-y-1 border-l border-line/15">
                    {[...g.sections.map((s) => [s.id, s.heading] as const), ["faq", "Frequently asked questions"] as const].map(([id, label]) => (
                      <li key={id}>
                        <a href={`#${id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[15px] text-muted hover:border-accent hover:text-ink">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="rounded-card bg-deep p-6 text-deep-ink">
                  <p className="font-serif text-2xl leading-snug tracking-[-0.03em]">Check a leaf now</p>
                  <p className="mt-2 text-sm text-deep-muted">Photograph one leaf and get a result with a confidence score.</p>
                  <ScanCTA variant="light" size="md" className="mt-5 w-full">
                    Scan a leaf now
                  </ScanCTA>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
