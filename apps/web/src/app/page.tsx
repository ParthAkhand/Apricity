import { BrainCircuit, Building2, GraduationCap, MonitorSmartphone, Radio, ShieldCheck } from "lucide-react";
import { getProducts, getSettings } from "@/lib/api";
import { Partners } from "@/components/Partners";
import { DemoButton } from "@/components/DemoButton";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { ProductCard } from "@/components/ProductCard";
import { CoverageMap } from "@/components/CoverageMap";

export default async function Home() {
  const [products, s] = await Promise.all([getProducts(), getSettings()]);
  const opts = products.map((p) => ({ slug: p.slug, name: p.name }));
  const serve = [
    { icon: Building2, t: "Municipal corporations", d: "Commissioners and ULBs running sanitation and field operations.", b: ["Sanitation audits with geo-tagged photos", "Collection and vehicle monitoring", "Commissioner View across wards"] },
    { icon: ShieldCheck, t: "Enterprises", d: "Heads who need verified attendance and field visibility.", b: ["Face attendance with location", "Leave management", "Planned vs actual manpower"] },
    { icon: GraduationCap, t: "Institutions", d: "Schools and campuses marking attendance by face.", b: ["1:N group mode for a whole classroom", "Verified, location-stamped marks", "Simple reports for managers"] },
  ];
  const capabilities = [
    { icon: BrainCircuit, t: "AI-driven solutions", d: "Intelligent automation and models that predict outcomes and streamline operations." },
    { icon: MonitorSmartphone, t: "Websites and app development", d: "Responsive websites and mobile apps built for performance, scale and a good user experience." },
    { icon: ShieldCheck, t: "Advanced data security", d: "Encryption, secure storage and preventive measures that protect information from unauthorised access." },
    { icon: Radio, t: "Real-time information", d: "Updates from devices and transactions delivered straight to the people who decide." },
  ];
  return (
    <>
      <section className="on-dark grid-bg relative overflow-hidden bg-ink text-paper">
        <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1fr_1.15fr] lg:pb-24">
          <div className="hero-out">
            <p className="eyebrow step-in">{s.brandLine}</p>
            <h1 className="step-in mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.98]">{s.tagline}</h1>
            <p className="mt-6 max-w-md text-lg text-paper/75">
              Unlock the power of AI to transform urban spaces and drive smarter, faster solutions for tomorrow’s cities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DemoButton products={opts} />
              <a href="#products" className="btn btn-ghost">See our products</a>
            </div>
          </div>
          <CoverageMap />
        </div>
      </section>

      <div className="sheet">
        <dl className="border-b border-ink/10 bg-white">
          <div className="container-x grid grid-cols-3 divide-x divide-ink/10">
            {s.stats.map((x) => (
              <div key={x.label} className="flex flex-col-reverse py-8 pl-4 first:pl-0 sm:py-10 sm:pl-8">
                <dt className="mt-1 text-sm text-ink/65">{x.label}</dt>
                <dd className="font-display text-3xl font-bold sm:text-5xl"><CountUp value={x.value} /></dd>
              </div>
            ))}
          </div>
        </dl>

        <section id="products" className="container-x scroll-mt-20 py-16 md:py-24">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="eyebrow">Our products</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Innovating with AI to transform tomorrow</h2>
            </div>
            <p className="max-w-md text-ink/70 md:justify-self-end">Each product solves one real job for the people running a city or an organisation. Open a card to learn more.</p>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {products.map((p, i) => <li key={p.id}><Reveal delay={i * 80} className="h-full"><ProductCard product={p} /></Reveal></li>)}
          </ul>
        </section>

        <section className="border-y border-ink/10 bg-white py-16 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">About us</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">A software company building for cities and organisations.</h2>
              <p className="mt-5 max-w-md text-ink/70">{s.name} is the software brand of {s.parentCompany}, based in Indore. We build products that help municipal corporations, enterprises and institutions run field operations with verified, real-time data.</p>
              <a href="/about" className="btn btn-ghost mt-7">More about us</a>
            </div>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {capabilities.map(({ icon: Icon, t, d }) => (
                <li key={t} className="grid grid-cols-[auto_1fr] gap-5 py-6">
                  <Icon className="mt-1 text-accent-d" aria-hidden />
                  <div><h3 className="font-display text-lg font-semibold">{t}</h3><p className="mt-1 text-ink/70">{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container-x py-16 md:py-24">
          <p className="eyebrow">Who we serve</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold sm:text-5xl">Built for people who run cities, teams and campuses.</h2>
          <p className="mt-4 max-w-2xl text-ink/70">Our customers are municipal corporations, enterprises and institutions. Each gets the same platform, shaped around the way their people actually work.</p>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
            {serve.map(({ icon: Icon, t, d, b }) => (
              <li key={t} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <Icon className="text-accent-d" aria-hidden />
                <h3 className="mt-4 font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-ink/70">{d}</p>
                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4 text-sm">
                  {b.map((x) => <li key={x} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 bg-accent" aria-hidden />{x}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <Partners />

        <section className="on-dark grid-bg bg-ink text-paper">
          <div className="container-x flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-5xl">See it on your own operations</h2>
              <p className="mt-3 max-w-xl text-paper/75">Tell us about your city or organisation and we will arrange a walkthrough.</p>
            </div>
            <DemoButton products={opts} />
          </div>
        </section>
      </div>
    </>
  );
}
