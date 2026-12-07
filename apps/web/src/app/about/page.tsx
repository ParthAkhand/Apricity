import type { Metadata } from "next";
import { getProducts, getSettings } from "@/lib/api";
import { Partners } from "@/components/Partners";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = { title: "About", description: "About Apricity Digital, a Human Matrix Securite company based in Indore." };

const initials = (n: string) => n.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !w.endsWith(".")).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default async function About() {
  const [s, products] = await Promise.all([getSettings(), getProducts()]);
  const people = [
    { role: s.founder.title, name: s.founder.name, text: "Guiding our vision with expertise and innovation, dedicated to driving excellence and building a sustainable future for our organisation." },
    // CONFIRM: VPE and Aditi Agarwal are listed on the previous site; confirm they should appear
    { role: "VPE", name: "Aditi Agarwal", text: "Shaping strategies that empower growth and success for our clients and team." },
  ];
  return (
    <>
      <PageHero eyebrow="About us" title="Building smarter solutions for a digital future."
        lead={`${s.name} is a ${s.parentCompany} company, building AI-powered software for cities, enterprises and institutions.`} />

      <section className="py-[var(--section-gap)]">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <h2 className="lg:col-span-5">A software brand with a field-operations mindset.</h2>
          <div className="grid max-w-[62ch] gap-6 text-lg text-ink/80 lg:col-span-6 lg:col-start-7">
            <p>{s.name} is the software brand of {s.parentCompany}, based in Indore. We build AI-powered products for the people who run cities, enterprises and institutions, and who need to see what is happening on the ground without waiting for a report.</p>
            <p>Our work starts from a simple question: can the people doing the work, the people approving it and the people accountable for it all look at the same record? Matrix Track 2.0, our command and control suite, is our answer for municipal corporations. Matrix Track, our face-attendance app, brings the same idea to attendance.</p>
            <p>We keep the technology practical. Products are meant to go live on a customer&apos;s own data within days, and we say plainly that measurable results need all workforce and locations to be registered first.</p>
          </div>
        </div>
      </section>

      <section className="bg-paper-200 py-[var(--section-gap-s)]">
        <dl className="container-x grid gap-x-8 gap-y-16 md:grid-cols-2">
          {[
            { h: "Our mission", sub: "Empowering innovation, shaping tomorrow.", body: ["We harness AI and digital innovation to create smart, scalable solutions that enhance urban living and business growth. We develop technologies that simplify complex challenges: user-friendly apps, data-driven insights and responsive web design that help businesses and communities thrive.", "We aim to drive progress through technology, so that our solutions contribute to sustainable and intelligent growth."] },
            { h: "Our vision", sub: "Shaping the future with AI-powered urban innovation.", body: ["To lead the future of AI-powered solutions, transforming cities and businesses through intelligent automation, and to create a world where technology drives innovation and builds smarter, more efficient communities."] },
          ].map(({ h, sub, body }) => (
            <div key={h} className="border-t-2 border-ink pt-6">
              <dt className="text-sm font-medium text-muted">{h}</dt>
              <dd className="mt-4 max-w-[22ch] font-display text-section font-semibold leading-[1.05] tracking-[-0.03em]">{sub}</dd>
              {body.map((t) => <dd key={t} className="mt-6 max-w-[54ch] text-ink/80">{t}</dd>)}
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="At a glance" className="board on-dark py-[var(--section-gap-s)]">
        <dl className="container-x grid grid-cols-3">
          {s.stats.map((x, k) => (
            <div key={x.label} className={`flex flex-col-reverse gap-2 ${k > 0 ? "border-l border-board-muted/40 pl-6 sm:pl-10" : ""}`}>
              <dt className="text-sm text-board-muted sm:text-base">{x.label}</dt>
              <dd className="fig text-display-s text-board-type">{x.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-[var(--section-gap)]">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <h2 className="lg:col-span-5">Innovation, teamwork and room to grow.</h2>
          <dl className="border-b border-rule lg:col-span-6 lg:col-start-7">
            {[
              { t: "Innovation", d: "We build with AI and current technology, and we keep what works in the field rather than what looks good on a slide." },
              { t: "Teamwork", d: "Small teams with shared goals and honest feedback. The people who build a product also listen to the people who use it." },
              { t: "Growth", d: "We empower our people to grow with the products they build, and we want our customers to grow with them." },
            ].map(({ t, d }) => (
              <div key={t} className="grid gap-2 border-t border-rule py-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <dt className="text-title font-semibold tracking-[-0.015em]">{t}</dt>
                <dd className="text-ink/80">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-rule py-[var(--section-gap-s)]">
        <div className="container-x">
          <h2 className="mb-16">Meet the founders</h2>
          <ul className="grid gap-8 md:grid-cols-2">
            {people.map((p) => (
              <li key={p.name} className="flex gap-6">
                <span aria-hidden className="stock grid h-24 w-24 shrink-0 place-items-center font-display text-3xl font-semibold">{initials(p.name)}</span>
                <div>
                  <p className="text-title font-semibold tracking-[-0.015em]">{p.name}</p>
                  <p className="mt-1 text-muted">{p.role}</p>
                  <p className="mt-4 max-w-[44ch] text-ink/80">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-[var(--section-gap)]">
        <div className="container-x">
          <h2>Our products, in one place.</h2>
          <ul className="mt-16 border-b border-rule">
            {products.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
          </ul>
        </div>
      </section>

      <Partners />

      <section className="bg-paper-200 py-[var(--section-gap-s)]">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2>Part of {s.parentCompany}</h2>
            <p className="mt-6 max-w-[48ch] text-lead text-ink/80">{s.name} is the software brand of {s.parentCompany}.</p>
            <p className="mt-4 max-w-[52ch] text-ink/75">Our products are built and supported by {s.name}, and sit within the wider {s.parentCompany} family of businesses.</p>
          </div>
          <address className="stock grid gap-6 p-8 not-italic sm:p-10 lg:col-span-5 lg:col-start-8">
            <h3>Find us</h3>
            <dl className="grid gap-4">
              <div><dt className="text-sm text-muted">Company</dt><dd>{s.name}</dd></div>
              <div><dt className="text-sm text-muted">Based in</dt><dd>Indore, Madhya Pradesh</dd></div>
              <div><dt className="text-sm text-muted">We serve</dt><dd>Municipal corporations, enterprises, institutions</dd></div>
              <div><dt className="text-sm text-muted">Address</dt><dd>{s.address}</dd></div>
              <div><dt className="text-sm text-muted">Phone and email</dt><dd className="grid"><a className="link" href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a><a className="link" href={`mailto:${s.email}`}>{s.email}</a></dd></div>
            </dl>
          </address>
        </div>
      </section>
    </>
  );
}
