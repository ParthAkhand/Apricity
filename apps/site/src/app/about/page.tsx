import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Compass, Target } from "lucide-react";
import { ClosingCTA } from "@/components/ClosingCTA";
import { CountUp } from "@/components/CountUp";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Spot } from "@/components/Spot";
import { getSettings, telHref } from "@/lib/api";

export const metadata: Metadata = {
  title: "About",
  description: "About Apricity Digital, a Human Matrix Securite company based in Indore.",
  alternates: { canonical: "/about" },
};

export default async function About() {
  const s = await getSettings();
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
  return (
    <>
      <PageHero title="Building smarter solutions for a digital future" lead={`${s.name} is a ${s.parentCompany} company, building AI-powered software for cities, enterprises and institutions.`} />

      <section aria-labelledby="story-h" className="container-site grid gap-12 py-18 lg:grid-cols-12 lg:py-24">
        <Reveal className="lg:col-span-7">
          <h2 id="story-h" className="display-lg max-w-[16ch]">A software brand with a field-operations mindset</h2>
          <div className="mt-8 space-y-5 text-lg text-ink-muted">
            <p>{s.name} is the software brand of {s.parentCompany}. We build AI-powered products for the people who run cities, enterprises and institutions, and who need to see what is happening on the ground without waiting for a report.</p>
            <p>Our work starts from one question: can the people doing the work, the people approving it and the people accountable for it all look at the same record? Matrix Track 2.0 is our answer for municipal corporations, and Matrix Track brings the same idea to attendance.</p>
            <p>Products go live on a customer&apos;s own data within days. Measurable results need all workforce and locations to be registered first, and we say so up front.</p>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <dl className="tile divide-y divide-hairline px-7">
            {[["Company", s.name], ["Parent company", s.parentCompany], ["We serve", "Municipal corporations, enterprises and institutions"]].map(([k, v]) => (
              <div key={k} className="py-5">
                <dt className="text-sm text-ink-muted">{k}</dt>
                <dd className="mt-1 text-xl font-medium tracking-[-0.02em]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Mission and vision: the current site's wording. */}
      <section aria-label="Mission and vision" className="container-site grid gap-5 py-18 md:grid-cols-2 lg:py-24">
        <Reveal className="h-full">
          <Spot hue={0}>
            <Target className="h-7 w-7" aria-hidden />
            <h2 className="display-md mt-10">Our mission</h2>
            <p className="mt-2 text-xl font-medium">Empowering innovation, shaping tomorrow.</p>
            <p className="mt-4 text-lg">We harness AI and digital innovation to create smart, scalable solutions that enhance urban living and business growth: user-friendly apps, data-driven insights and responsive web design that help businesses and communities thrive.</p>
            <p className="mt-4 text-lg">We aim to drive progress through technology, so that our solutions contribute to sustainable and intelligent growth.</p>
          </Spot>
        </Reveal>
        <Reveal className="h-full" delay={0.08}>
          <Spot hue={1}>
            <Compass className="h-7 w-7" aria-hidden />
            <h2 className="display-md mt-10">Our vision</h2>
            <p className="mt-2 text-xl font-medium">Shaping the future with AI-powered urban innovation.</p>
            <p className="mt-4 text-lg">To lead the future of AI-powered solutions, transforming cities and businesses through intelligent automation, and to create a world where technology drives innovation and builds smarter, more efficient communities.</p>
          </Spot>
        </Reveal>
      </section>

      {s.stats.length > 0 ? (
        <section aria-label="In numbers" className="container-site">
          <dl className="grid gap-8 border-y border-hairline py-12 sm:grid-cols-3">
            {s.stats.map((x) => (
              <div key={x.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-lg text-ink-muted">{x.label}</dt>
                <dd className="display-xxl"><CountUp value={x.value} /></dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section aria-labelledby="lead-h" className="container-site grid gap-5 py-18 md:grid-cols-2 lg:py-24">
        {/* Founder: name, title, photo (supplied by the user) and the one line the current site gives. */}
        <Reveal className="h-full">
          <div className="tile h-full p-8 sm:p-10">
            <h2 id="lead-h" className="text-lg text-ink-muted">Leadership</h2>
            <div className="mt-8 flex items-center gap-5">
              <Image
                src="/founder-sunpreet-singh.png"
                alt={`${s.founder.name}, ${s.founder.title}`}
                width={632}
                height={868}
                sizes="112px"
                className="h-36 w-28 shrink-0 rounded-2xl object-cover object-top"
              />
              <div>
                <p className="display-md">{s.founder.name}</p>
                <p className="mt-1 text-xl text-signal">{s.founder.title}</p>
              </div>
            </div>
            <p className="mt-5 text-lg text-ink-muted">Guiding our vision with expertise and innovation, he is dedicated to driving excellence and building a sustainable future for our organization.</p>
          </div>
        </Reveal>
        <Reveal className="h-full" delay={0.08}>
          <Spot hue={2}>
            <h2 className="text-lg">Part of {s.parentCompany}</h2>
            <p className="display-md mt-8">{s.name} is a {s.parentCompany} company.</p>
            <address className="mt-8 space-y-1 text-lg not-italic">
              <p>{s.address}</p>
              <p><a className="num underline-offset-4 hover:underline" href={telHref(s.phone)}>{s.phone}</a></p>
              <p><a className="underline-offset-4 hover:underline" href={`mailto:${s.email}`}>{s.email}</a></p>
              <p className="pt-3">
                <a className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4" href={map} target="_blank" rel="noopener noreferrer">
                  View on map <ArrowUpRight className="h-4 w-4" aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </address>
          </Spot>
        </Reveal>
      </section>

      <ClosingCTA settings={s} />
    </>
  );
}
