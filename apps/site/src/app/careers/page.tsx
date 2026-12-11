import type { Metadata } from "next";
import { BrainCircuit, Lightbulb, MapPinned, Radio, Rocket, ScanFace, Users } from "lucide-react";
import { CareersForm } from "@/components/CareersForm";
import { Magnetic } from "@/components/Magnetic";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Spot } from "@/components/Spot";

export const metadata: Metadata = { title: "Careers", description: "Join Apricity Digital and build solutions that matter.", alternates: { canonical: "/careers" } };

const values = [
  { icon: Lightbulb, t: "Innovation", d: "We build with AI and current technology, and we care about solutions that hold up in real field conditions." },
  { icon: Users, t: "Teamwork", d: "Small teams, shared goals, honest feedback. You work close to the people who use what you build." },
  { icon: Rocket, t: "Growth", d: "We empower our people to grow with the products they build. As a product widens, so does your work." },
];

const areas = [
  { icon: ScanFace, t: "Face recognition", d: "Face attendance for one person or a whole group, with geotagged check-ins and leave management." },
  { icon: MapPinned, t: "Maps and field operations", d: "Live GIS asset maps, geo-tagged audits, and collection and vehicle monitoring." },
  { icon: BrainCircuit, t: "AI scoring", d: "Hygiene scoring from photos, and models that turn field data into decisions." },
  { icon: Radio, t: "Dashboards", d: "Ward scorecards and a Commissioner View that match the ULB dashboard." },
];

export default function Careers() {
  return (
    <>
      <PageHero
        title="Empowering innovation, shaping tomorrow"
        lead="At Apricity Digital, we believe in innovation, teamwork and empowering our people to grow. Join us to build solutions that matter."
      >
        <Magnetic><a href="#apply" className="pill-primary">Apply now</a></Magnetic>
      </PageHero>

      <section aria-label="What we value" className="container-site py-18 lg:py-24">
        <ul className="grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, t, d }, i) => (
            <li key={t}>
              <Reveal className="h-full" delay={i * 0.08}>
                <Spot hue={i}>
                  <Icon className="h-7 w-7" aria-hidden />
                  <h2 className="display-md mt-10">{t}</h2>
                  <p className="mt-3 text-lg">{d}</p>
                </Spot>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="areas-h" className="container-site py-18 lg:py-24">
        <Reveal>
          <h2 id="areas-h" className="display-lg max-w-[18ch]">Work on software that cities and teams use every day</h2>
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {areas.map(({ icon: Icon, t, d }, i) => (
            <li key={t}>
              <Reveal className="tile flex h-full gap-5 p-7" delay={(i % 2) * 0.08}>
                <Icon className="h-6 w-6 shrink-0 text-signal" aria-hidden />
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{t}</h3>
                  <p className="mt-2 text-ink-muted">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="apply" aria-labelledby="apply-h" className="container-site scroll-mt-20 pb-24 lg:pb-32">
        <Reveal className="relative overflow-hidden rounded-spot border border-hairline bg-surface-1 p-6 sm:p-10 lg:p-14">
          <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 60% at 100% 0%, rgb(212 77 240 / 0.45), transparent 70%)" }} />
          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="apply-h" className="display-lg">Apply</h2>
              <p className="subhead mt-5">Tell us about yourself and upload your resume.</p>
            </div>
            <div className="lg:col-span-8"><CareersForm /></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
