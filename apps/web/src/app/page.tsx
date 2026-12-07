import Link from "next/link";
import { getProducts, getSettings } from "@/lib/api";
import { Partners } from "@/components/Partners";
import { DemoButton } from "@/components/DemoButton";
import { ProductCard } from "@/components/ProductCard";
import { AuditFlow } from "@/components/AuditFlow";
import { Audiences } from "@/components/Audiences";
import { CloseBand } from "@/components/CloseBand";

export default async function Home() {
  const [products, s] = await Promise.all([getProducts(), getSettings()]);
  const opts = products.map((p) => ({ slug: p.slug, name: p.name }));
  const serve = [
    { t: "Municipal corporations", d: "Commissioners and ULBs running sanitation and field operations.", b: ["Sanitation audits with geo-tagged photos", "Collection and vehicle monitoring", "Commissioner View across wards"] },
    { t: "Enterprises", d: "Heads who need verified attendance and field visibility.", b: ["Face attendance with location", "Leave management", "Planned vs actual manpower"] },
    { t: "Institutions", d: "Schools and campuses marking attendance by face.", b: ["1:N group mode for a whole classroom", "Verified, location-stamped marks", "Simple reports for managers"] },
  ];
  const capabilities = [
    { t: "AI-driven solutions", d: "Intelligent automation and models that predict outcomes and streamline operations." },
    { t: "Websites and app development", d: "Responsive websites and mobile apps built for performance, scale and a good user experience." },
    { t: "Advanced data security", d: "Encryption, secure storage and preventive measures that protect information from unauthorised access." },
    { t: "Real-time information", d: "Updates from devices and transactions delivered straight to the people who decide." },
  ];
  return (
    <>
      {/* Corridor hero on the desk; it runs up under the floating nav. */}
      <section className="desk -mt-[76px] flex min-h-[100svh] flex-col pt-[76px]">
        <div className="container-x flex flex-1 flex-col items-center justify-center py-16 text-center">
          {/* Non-breaking hyphen keeps "AI-Driven" on one line. */}
          <h1 className="settle mx-auto max-w-[15ch] text-poster">{s.tagline.replace(/-/g, "‑")}</h1>
          <p className="settle mx-auto mt-10 max-w-[40ch] text-lead text-ink/80" style={{ ["--d" as string]: "120ms" }}>
            {s.brandLine} for municipal corporations, enterprises and institutions.
          </p>
          <div className="settle mt-10 flex flex-wrap justify-center gap-4" style={{ ["--d" as string]: "220ms" }}>
            <DemoButton products={opts} />
            <a href="#products" className="btn btn-ghost">Explore products</a>
          </div>
        </div>
        <dl aria-label="At a glance" className="container-x grid w-full grid-cols-3 gap-x-4 pb-12 sm:gap-x-0">
          {s.stats.map((x, k) => (
            <div key={x.label} className={`flex min-w-0 flex-col-reverse justify-end gap-1 border-t-2 border-ink pt-4 ${k > 0 ? "sm:pl-10" : ""}`}>
              <dt className="text-sm text-ink/70 sm:text-base">{x.label}</dt>
              <dd className="fig text-2xl sm:text-4xl">{x.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="products" className="py-[var(--section-gap-s)]">
        <div className="container-x">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="lg:col-span-7">Innovating with AI to transform tomorrow</h2>
            <p className="max-w-[44ch] text-lead text-ink/75 lg:col-span-4 lg:col-start-9">Each product solves one real job for the people running a city or an organisation.</p>
          </div>
          <ul className="mt-16 border-b border-rule">
            {products.map((p, i) => <li key={p.id}><ProductCard product={p} lead={i === 0} /></li>)}
          </ul>
        </div>
      </section>

      <section className="bg-paper-200 py-[var(--section-gap)]">
        <div className="container-x">
          <h2 className="mb-16">From a photo to a decision.</h2>
          <AuditFlow />
        </div>
      </section>

      <section className="py-[var(--section-gap)]">
        <div className="container-x">
          <h2 className="mb-16 max-w-[22ch]">Built for people who run cities, teams and campuses.</h2>
          <Audiences items={serve} />
        </div>
      </section>

      <section className="border-t border-rule py-[var(--section-gap-s)]">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 className="text-display-s lg:col-span-7">A software company building for cities and organisations.</h2>
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
              <p className="text-ink/80">{s.name} is the software brand of {s.parentCompany}, based in Indore. We build products that help municipal corporations, enterprises and institutions run field operations with verified, real-time data.</p>
              <Link href="/about" className="btn btn-ghost mt-8">More about us</Link>
            </div>
          </div>
          <dl className="mt-24 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <div key={c.t} className="border-t-2 border-ink pt-6 pb-10">
                <dt className="text-title font-semibold tracking-[-0.015em]">{c.t}</dt>
                <dd className="mt-3 text-ink/75">{c.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Partners />

      <CloseBand title="See it on your own operations" line="Tell us about your city or organisation and we will arrange a walkthrough." products={opts} />
    </>
  );
}
