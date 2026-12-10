import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { ClosingCTA } from "@/components/ClosingCTA";
import { CommandCentre } from "@/components/CommandCentre";
import { DashboardMock } from "@/components/DashboardMock";
import { CountUp } from "@/components/CountUp";
import { EstateScene } from "@/components/EstateScene";
import { HeroMesh } from "@/components/HeroMesh";
import { Magnetic } from "@/components/Magnetic";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { Spotlight, type Slide } from "@/components/Spotlight";
import { getProducts, getSettings, isExternal, productHref } from "@/lib/api";

// Key platforms shown in the home spotlight, in this order.
const SPOTLIGHT = ["matrix-track-2", "matrix-estate"];

export const metadata: Metadata = { alternates: { canonical: "/" } };

const audiences = [
  { title: "Municipal corporations and ULBs", text: "Commissioners and sector in-charges see attendance, sanitation audits and ward scorecards in one view." },
  { title: "Enterprises", text: "Verified, location-stamped attendance for field crews and site teams, wherever the work happens." },
  { title: "Institutions", text: "Face attendance for classrooms and staff, one person at a time or a whole group at once." },
];

export default async function Home() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  // Slides read each product's own seed data; an unpublished product drops out.
  const slides: Slide[] = SPOTLIGHT.flatMap((slug) => products.filter((p) => p.slug === slug)).map((p) => ({
    product: p,
    href: productHref(p),
    external: isExternal(p),
    visual:
      p.slug === "matrix-track-2" ? <CommandCentre />
      : p.slug === "matrix-estate" ? <div className="grid gap-5"><EstateScene /><DashboardMock product={p} /></div>
      : <DashboardMock product={p} />,
  }));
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
              <Magnetic><Link href="/contact#lead-form" className="pill-primary">Request a demo</Link></Magnetic>
              <Magnetic><Link href="/products" className="pill-secondary">Explore products</Link></Magnetic>
            </div>
          </div>
        </div>
      </section>

      {slides.length > 0 ? <Spotlight slides={slides} /> : null}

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

      <ClosingCTA settings={settings} />
    </>
  );
}
