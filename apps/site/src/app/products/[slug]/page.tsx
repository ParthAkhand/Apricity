import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Plus } from "lucide-react";
import { CommandCentre } from "@/components/CommandCentre";
import { DashboardMock } from "@/components/DashboardMock";
import { FaceAttendanceMock } from "@/components/FaceAttendanceMock";
import { HowItWorks } from "@/components/HowItWorks";
import { LeadForm } from "@/components/LeadForm";
import { Magnetic } from "@/components/Magnetic";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Spot } from "@/components/Spot";
import { getProduct, getProducts, getSettings } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every internal product is pre-rendered at build time from packages/shared/src/seed.ts.
export async function generateStaticParams() {
  return (await getProducts()).filter((p) => p.landingType === "INTERNAL").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p || p.landingType !== "INTERNAL") return {};
  const url = `/products/${p.slug}`;
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: url },
    // A page-level openGraph replaces the inherited one, so the site image and name are repeated here.
    openGraph: { title: p.name, description: p.summary, url, type: "website", siteName: "Apricity Digital", locale: "en_IN", images: "/opengraph-image" },
  };
}

// The flagship gets the code-built showcase of its two signature surfaces: the command view and the Matrix Track
// attendance app (its entry module). Other internal products show the data-driven dashboard only.
const FLAGSHIP = "matrix-track-2";

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [p, all, s] = await Promise.all([getProduct(slug), getProducts(), getSettings()]);
  if (!p || p.landingType !== "INTERNAL") notFound(); // EXTERNAL products never get an internal page
  const c = p.content;
  const opts = all.map((x) => ({ slug: x.slug, name: x.name }));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: p.name,
      description: p.summary,
      url: `${SITE_URL}/products/${p.slug}`,
      applicationCategory: "BusinessApplication",
      publisher: { "@type": "Organization", name: s.name, parentOrganization: { "@type": "Organization", name: s.parentCompany } },
    },
    // FAQPage markup makes the FAQ eligible for rich results.
    ...(c.faq.length > 0
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        title={c.headline || p.tagline}
        lead={p.summary}
        aside={<DashboardMock product={p} />}
      >
        <Magnetic><a href="#demo" className="pill-primary">Request a demo</a></Magnetic>
        {p.modules.length > 0 ? <Magnetic><a href="#modules" className="pill-secondary">See modules</a></Magnetic> : null}
      </PageHero>

      {p.metrics.length > 0 ? (
        <section aria-label={`${p.name} in numbers`} className="container-site">
          <dl className="grid gap-5 border-y border-hairline py-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-ink-muted">{m.label}</dt>
                <dd className="display-md num">{m.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {c.problem || c.outcome ? (
        <section aria-label="Problem and outcome" className="container-site grid gap-5 py-18 md:grid-cols-2 lg:py-24">
          {c.problem ? (
            <Reveal className="h-full">
              <div className="tile h-full p-8 sm:p-10">
                <h2 className="text-lg text-ink-muted">The problem</h2>
                <p className="display-md mt-4">{c.problem}</p>
              </div>
            </Reveal>
          ) : null}
          {c.outcome ? (
            <Reveal className="h-full" delay={0.08}>
              <Spot hue={0}>
                <h2 className="text-lg">The outcome</h2>
                <p className="display-md mt-4">{c.outcome}</p>
              </Spot>
            </Reveal>
          ) : null}
        </section>
      ) : null}

      {p.modules.length > 0 ? (
        <section id="modules" aria-labelledby="modules-h" className="container-site py-18 lg:py-24">
          <Reveal>
            <h2 id="modules-h" className="display-lg max-w-[16ch]">Key modules</h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {p.modules.map((m, i) => (
              <li key={m.title}>
                <Reveal className="tile h-full p-7" delay={(i % 3) * 0.08}>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{m.title}</h3>
                  <p className="mt-3 text-ink-muted">{m.description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {c.steps.length > 0 ? (
        <section aria-labelledby="how-h" className="container-site grid gap-12 py-18 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <h2 id="how-h" className="display-lg max-w-[14ch] lg:sticky lg:top-28">How it works</h2>
          </div>
          <div className="lg:col-span-7">
            <HowItWorks steps={c.steps} />
          </div>
        </section>
      ) : null}

      {p.slug === FLAGSHIP ? (
        <section aria-labelledby="showcase-h" className="container-site py-18 lg:py-24">
          <Reveal>
            <h2 id="showcase-h" className="display-lg max-w-[18ch]">From the field app to the Commissioner View</h2>
            <p className="subhead mt-5 max-w-[48ch] text-ink-muted">
              Field teams mark attendance by face, alone or as a group. Every check rolls up into ward scorecards. Try both
              screens.
            </p>
          </Reveal>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4"><FaceAttendanceMock /></Reveal>
            <Reveal className="lg:col-span-8" delay={0.1}><CommandCentre /></Reveal>
          </div>
        </section>
      ) : null}

      {p.audience.length > 0 || p.features.length > 0 ? (
        <section aria-label="Who it is for and what it includes" className="container-site grid gap-5 py-18 md:grid-cols-2 lg:py-24">
          {p.audience.length > 0 ? (
            <Reveal className="h-full">
              <Spot hue={1}>
                <h2 className="display-md">Who it is for</h2>
                <ul className="mt-6 space-y-3 text-lg">
                  {p.audience.map((a) => <li key={a} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0" aria-hidden />{a}</li>)}
                </ul>
              </Spot>
            </Reveal>
          ) : null}
          {p.features.length > 0 ? (
            <Reveal className="h-full" delay={0.08}>
              <div className="tile h-full p-8 sm:p-10">
                <h2 className="display-md">What it includes</h2>
                <ul className="mt-6 space-y-3 text-lg">
                  {p.features.map((f) => <li key={f} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-signal" aria-hidden />{f}</li>)}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </section>
      ) : null}

      {c.faq.length > 0 ? (
        <section aria-labelledby="faq-h" className="container-site grid gap-10 py-18 lg:grid-cols-12 lg:py-24">
          <Reveal className="lg:col-span-4">
            <h2 id="faq-h" className="display-lg">Questions</h2>
          </Reveal>
          {/* Native details/summary: works without JS and is keyboard accessible. */}
          <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
            {c.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="max-w-[60ch] pb-6 text-lg text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      <section id="demo" aria-labelledby="demo-h" className="container-site scroll-mt-20 pb-24 lg:pb-32">
        <Reveal className="relative overflow-hidden rounded-spot border border-hairline bg-surface-1 p-6 sm:p-10 lg:p-14">
          <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 60% at 100% 0%, rgb(106 76 245 / 0.5), transparent 70%)" }} />
          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="demo-h" className="display-lg">Request a demo</h2>
              <p className="subhead mt-5">See {p.name} on your own data. We will get back to you.</p>
              <p className="mt-6 text-ink-muted">Prefer to talk? <Link href="/contact" className="link">Contact us</Link>.</p>
            </div>
            <div className="lg:col-span-8">
              <LeadForm products={opts} source={`product-${p.slug}`} defaultProduct={p.slug} />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
