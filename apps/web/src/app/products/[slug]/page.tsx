import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/api";
import { DemoButton } from "@/components/DemoButton";
import { LeadForm } from "@/components/LeadForm";
import { LiveCommand } from "@/components/LiveCommand";
import { AuditFlow } from "@/components/AuditFlow";
import { ModuleExplorer } from "@/components/ModuleExplorer";
import { FaceScanHero } from "@/components/FaceScanHero";
import { CoverageRule, DashboardsSplit } from "@/components/Sections";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

// Pre-render known internal products; products added later render on first visit (dynamicParams).
export async function generateStaticParams() {
  return (await getProducts()).filter((p) => p.landingType === "INTERNAL").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p || p.landingType !== "INTERNAL") return {};
  const url = `/products/${p.slug}`;
  return { title: p.name, description: p.summary, alternates: { canonical: url }, openGraph: { title: p.name, description: p.summary, url, type: "website" } };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getProduct(slug), getProducts()]);
  // EXTERNAL products never get an internal page.
  if (!p || p.landingType !== "INTERNAL") notFound();
  const opts = all.map((x) => ({ slug: x.slug, name: x.name }));
  const c = p.content;
  // Matrix Track 2.0 tells its steps through the audit run (with who does each), so the generic steps list would repeat it.
  const auditRun = p.slug === "matrix-track-2";
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.summary,
    applicationCategory: "BusinessApplication",
    publisher: { "@type": "Organization", name: "Apricity Digital" },
  };
  // FAQPage markup makes the FAQ eligible for rich results.
  const faqLd = c.faq.length > 0 && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const visual = p.slug === "matrix-track-2" ? <LiveCommand /> : p.slug === "matrix-track" ? <FaceScanHero /> : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}

      {/* Stage hero on the desk: the name and its one line on five columns, the product on seven. */}
      <section className="desk -mt-[76px] flex min-h-[100svh] items-center pb-8 pt-[124px]">
        <div className={`container-x grid items-center gap-12 ${visual ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
          <div className="min-w-0">
            <h1 className="settle text-poster">{p.name}</h1>
            <p className="settle mt-6 max-w-[34ch] text-lead text-ink/80" style={{ ["--d" as string]: "120ms" }}>{c.headline || p.tagline}</p>
            <div className="settle mt-10" style={{ ["--d" as string]: "220ms" }}><DemoButton products={opts} defaultProduct={p.slug} /></div>
          </div>
          {visual && <div className="min-w-0" data-slot="product-hero" data-kind="product">{visual}</div>}
        </div>
      </section>

      {(c.problem || c.outcome) && (
        <section className="py-[var(--section-gap-s)]">
          <div className="container-x">
            <h2 className="max-w-[30ch] text-display-s">{p.summary}</h2>
            <dl className="mt-20 grid gap-x-8 gap-y-12 border-t border-rule pt-10 md:grid-cols-2">
              {c.problem && <div><dt className="text-sm font-medium text-muted">The problem</dt><dd className="mt-3 max-w-[40ch] text-title leading-[1.35]">{c.problem}</dd></div>}
              {c.outcome && <div><dt className="text-sm font-medium text-muted">The outcome</dt><dd className="mt-3 max-w-[40ch] text-title leading-[1.35]">{c.outcome}</dd></div>}
            </dl>
              {p.metrics.length > 0 && (
              <dl className="mt-12 grid max-w-md grid-cols-2 border-t border-ink/80 pt-5">
                {p.metrics.map((m, k) => (
                  <div key={m.label} className={`flex flex-col-reverse gap-1 ${k > 0 ? "border-l border-rule-2 pl-6" : ""}`}>
                    <dt className="text-sm text-ink/70">{m.label}</dt>
                    <dd className="fig text-2xl">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {p.modules.length > 0 && (
        <section className="bg-paper-200 py-[var(--section-gap)]">
          <div className="container-x">
            <h2 className="mb-16">What is inside {p.name}</h2>
            <ModuleExplorer modules={p.modules} audience={p.audience} />
            {p.features.length > 0 && (
              <ul className="mt-20 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {p.features.map((f) => <li key={f} className="border-t border-rule-2 py-4 font-medium">{f}</li>)}
              </ul>
            )}
          </div>
        </section>
      )}

      {auditRun && (
        <>
          <section className="py-[var(--section-gap)]">
            <div className="container-x">
              <h2 className="mb-16 max-w-[24ch]">From a photo to a decision, with a name against every step.</h2>
              <AuditFlow />
            </div>
          </section>
          <CoverageRule />
          <DashboardsSplit />
        </>
      )}

      {p.slug === "matrix-track" && (
        <section className="py-[var(--section-gap)]">
          <div className="container-x">
            <h2 className="mb-16 max-w-[24ch]">One person at a time, or a whole group in one capture.</h2>
            <dl className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {[
                { t: "1:1 attendance", d: "Each person marks their own attendance by face. It suits offices and individual check-ins where every mark must be tied to one person.", b: ["Face match recorded with the mark", "Location attached to each mark", "Leave management alongside"] },
                { t: "1:N group mode", d: "Capture a whole field crew or classroom in one go, instead of queueing people one by one. It suits places where time at the gate matters.", b: ["Mark a crew or classroom together", "Same verified, location-stamped record", "Rolls up into the same reports"] },
              ].map((x) => (
                <div key={x.t} className="border-t-2 border-ink pt-6">
                  <dt className="text-title font-semibold tracking-[-0.015em]">{x.t}</dt>
                  <dd className="mt-3 max-w-[48ch] text-ink/80">{x.d}</dd>
                  <dd><ul className="mt-6 border-b border-rule">{x.b.map((y) => <li key={y} className="border-t border-rule py-3">{y}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {!auditRun && c.steps.length > 0 && (
        <section className="py-[var(--section-gap)]">
          <div className="container-x">
            <h2 className="mb-16">{c.steps.length} steps from setup to a result you can read.</h2>
            <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
              {c.steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-6">
                  <span className="fig text-2xl text-ink/70">{i + 1}</span>
                  <h3 className="mt-6">{s.title}</h3>
                  <p className="mt-3 text-ink/75">{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {p.audience.length > 0 && (
        <section className="border-t border-rule py-[var(--section-gap-s)]">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
            <h2 className="lg:col-span-5">Made for the people who use it every day.</h2>
            <ul className="border-b border-rule lg:col-span-6 lg:col-start-7">
              {p.audience.map((a) => <li key={a} className="border-t border-rule py-6 text-title font-medium">{a}</li>)}
            </ul>
          </div>
        </section>
      )}

      {c.faq.length > 0 && (
        <section className="bg-paper-200 py-[var(--section-gap)]">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
            <h2 className="lg:col-span-4">Straight answers.</h2>
            <div className="border-b border-rule-2 lg:col-span-7 lg:col-start-6">
              {c.faq.map((f) => (
                <details key={f.q} className="group border-t border-rule-2">
                  <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 rounded-stock py-5 text-title font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="fig text-2xl text-ink/60 transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-[60ch] pb-8 text-ink/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="demo" className="py-[var(--section-gap)]">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2>Request a demo of {p.name}</h2>
            <p className="mt-6 max-w-[40ch] text-lead text-ink/75">Tell us about your organisation and what you want to see. We will arrange a walkthrough on your own use case.</p>
          </div>
          <div className="stock p-6 sm:p-10 lg:col-span-7"><LeadForm products={opts} source={`product-${p.slug}`} defaultProduct={p.slug} /></div>
        </div>
      </section>
    </>
  );
}
