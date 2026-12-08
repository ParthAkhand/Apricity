import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@apricity/shared";
import { CommandCentre } from "@/components/CommandCentre";
import { CountUp } from "@/components/CountUp";
import { HeroMesh } from "@/components/HeroMesh";
import { HowItWorks } from "@/components/HowItWorks";
import { Magnetic } from "@/components/Magnetic";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getProducts, getSettings, isExternal, productHref, telHref } from "@/lib/api";

const FLAGSHIP = "matrix-track-2";

const audiences = [
  { title: "Municipal corporations and ULBs", text: "Commissioners and sector in-charges see attendance, sanitation audits and ward scorecards in one view." },
  { title: "Enterprises", text: "Verified, location-stamped attendance for field crews and site teams, wherever the work happens." },
  { title: "Institutions", text: "Face attendance for classrooms and staff, one person at a time or a whole group at once." },
];

export default async function Home() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  // The platform sections read the flagship's own data, so admin edits show here too. Hidden if it is unpublished.
  const flagship = products.find((p) => p.slug === FLAGSHIP);
  const words = settings.tagline.split(" ");

  return (
    <>
      {/* Hero: text is server-rendered (LCP); the word rise is CSS, the mesh is a small client island. */}
      <section className="relative isolate -mt-16 overflow-hidden pb-24 pt-40 lg:pb-32 lg:pt-52">
        <HeroMesh />
        <div className="container-site">
          <h1 className="display-xxl max-w-[11ch]">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span data-motion className="rise" style={{ animationDelay: `${i * 60}ms` }}>{w}</span>{" "}
              </Fragment>
            ))}
          </h1>
          <div data-motion className="rise mt-10 max-w-[40rem]" style={{ animationDelay: `${words.length * 60 + 150}ms` }}>
            <p className="display-md">{settings.brandLine}</p>
            {/* Pure white over the mesh: 5.9:1 or better at the brightest blob (DESIGN.md 1). */}
            <p className="subhead mt-4">
              {settings.name} builds software for municipal corporations, enterprises and institutions: face attendance for field
              teams, sanitation audits, and a command view for the people who run a city.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic><Link href="/contact" className="pill-primary">Request a demo</Link></Magnetic>
              <Magnetic><Link href="/products" className="pill-secondary">Explore products</Link></Magnetic>
            </div>
          </div>
        </div>
      </section>

      {flagship ? <CommandBand product={flagship} /> : null}

      <section aria-labelledby="products-h" className="container-site py-18 lg:py-24">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="products-h" className="display-lg max-w-[16ch]">Software for the field and the control room</h2>
          <Link href="/products" className="link py-2 text-lg">All products</Link>
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.id} className={i === 0 ? "md:col-span-2" : undefined}>
              <Reveal className="h-full" delay={(i % 3) * 0.08}>
                <ProductCard product={p} href={productHref(p)} external={isExternal(p)} wide={i === 0} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {flagship && flagship.modules.length > 0 ? <Platform product={flagship} /> : null}

      {flagship && flagship.content.steps.length > 0 ? (
        <section aria-labelledby="how-h" className="container-site grid gap-12 py-18 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 id="how-h" className="display-lg max-w-[14ch]">From a photo in the field to the Commissioner&apos;s desk</h2>
              <p className="mt-6 max-w-[44ch] text-lg text-ink-muted">
                A field supervisor takes a geo-tagged photo, AI gives a hygiene score from 1 to 10, the Sector In-charge approves,
                and the City Commissioner reviews.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <HowItWorks steps={flagship.content.steps} />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="who-h" className="container-site py-18 lg:py-24">
        <Reveal>
          <h2 id="who-h" className="display-lg max-w-[16ch]">Built for the people who run cities and teams</h2>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => (
            <li key={a.title}>
              <Reveal className="tile h-full p-7" delay={i * 0.08}>
                <h3 className="text-xl font-semibold tracking-[-0.02em]">{a.title}</h3>
                <p className="mt-3 text-ink-muted">{a.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        {/* Stats are the old site's figures, stored with verified: false until the Director confirms them. */}
        {settings.stats.length > 0 ? (
          <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-hairline pt-12 sm:grid-cols-3">
            {settings.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-lg text-ink-muted">{s.label}</dt>
                <dd className="display-xxl"><CountUp value={s.value} /></dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>

      <section aria-labelledby="cta-h" className="container-site pb-24 lg:pb-32">
        <Reveal className="relative overflow-hidden rounded-spot border border-hairline bg-surface-1 p-8 sm:p-12 lg:p-16">
          {/* Coral + violet light at 60% max under pure-white text (6.45:1 and up). */}
          <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 90% at 100% 100%, rgb(255 85 119 / 0.6), transparent 70%), radial-gradient(50% 70% at 0% 0%, rgb(106 76 245 / 0.45), transparent 70%)" }} />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="cta-h" className="display-lg max-w-[12ch]">See it on your own data</h2>
              <p className="subhead mt-5 max-w-[34ch]">Tell us about your organisation and we will set up a demo.</p>
              <div className="mt-8">
                <Magnetic>
                  <Link href="/contact" className="pill-primary">Request a demo <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </Magnetic>
              </div>
            </div>
            <address className="text-lg not-italic lg:col-span-5">
              <p>{settings.address}</p>
              <p className="mt-3 flex flex-col gap-1">
                <a href={telHref(settings.phone)} className="num w-fit underline-offset-4 hover:underline">{settings.phone}</a>
                <a href={`mailto:${settings.email}`} className="w-fit underline-offset-4 hover:underline">{settings.email}</a>
              </p>
            </address>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/** Flagship band: copy on the left, the interactive command-centre mock on the right. */
function CommandBand({ product: p }: { product: Product }) {
  return (
    <section aria-labelledby="flagship-h" className="container-site grid gap-12 py-18 lg:grid-cols-12 lg:items-center lg:py-24">
      <Reveal className="lg:col-span-5">
        <p className="flex items-center gap-2 text-ink-muted"><span className="h-2 w-2 rounded-full bg-signal" aria-hidden />Flagship</p>
        <h2 id="flagship-h" className="display-lg mt-4">{p.name}</h2>
        <p className="subhead mt-5 max-w-[30ch]">{p.content.headline || p.tagline}</p>
        <p className="mt-5 max-w-[52ch] text-ink-muted">{p.summary}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Magnetic><Link href={productHref(p)} className="pill-primary">Explore {p.name}</Link></Magnetic>
          <Magnetic><Link href="/contact" className="pill-secondary">Request a demo</Link></Magnetic>
        </div>
      </Reveal>
      <Reveal className="lg:col-span-7" delay={0.1}>
        <CommandCentre />
      </Reveal>
    </section>
  );
}

/** Modules marquee + module grid, read from the flagship's data. */
function Platform({ product: p }: { product: Product }) {
  const chips = [...p.modules.map((m) => m.title), ...p.features];
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={`flex shrink-0 gap-3 pr-3 ${copy ? "marquee-copy" : ""}`}>
      {chips.map((c, i) => (
        <li key={i} className="whitespace-nowrap rounded-full border border-hairline bg-surface-1 px-5 py-3 text-lg">{c}</li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="platform-h" className="py-18 lg:py-24">
      <div className="container-site">
        <Reveal>
          <h2 id="platform-h" className="display-lg max-w-[18ch]">{p.name} brings every field operation into one platform</h2>
        </Reveal>
      </div>
      {/* 6. Marquee: pauses on hover/focus; wraps and stops under reduced motion. */}
      <div className="marquee-wrap mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee flex w-max">{row(false)}{row(true)}</div>
      </div>
      <ul className="container-site mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
  );
}
