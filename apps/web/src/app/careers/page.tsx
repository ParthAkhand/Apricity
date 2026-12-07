import type { Metadata } from "next";
import { CareersForm } from "@/components/CareersForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Careers", description: "Join Apricity Digital and build solutions that matter." };

const values = [
  { t: "Innovation", d: "We build with AI and current technology trends, and we care about solutions that hold up in real field conditions, not only in demos." },
  { t: "Teamwork", d: "Small teams, shared goals, honest feedback. You will work close to the people who use what you build." },
  { t: "Growth", d: "We empower our people to grow with the products they build. As a product widens, so does the work you can take on." },
];

const work = [
  ["Face recognition", "Attendance in 1:1 and 1:N group mode, with geotagging and leave management."],
  ["Maps and field operations", "Live GIS asset maps, geo-tagged audits and collection and vehicle monitoring."],
  ["AI scoring", "Hygiene scoring from photos and models that turn field data into decisions."],
  ["Dashboards", "Ward scorecards and a Commissioner View that stay consistent with the ULB dashboard."],
];

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Join us" title="Empowering innovation, shaping tomorrow."
        lead="At Apricity Digital, we believe in innovation, teamwork and empowering our employees to grow. Join us to build solutions that matter. Be part of the AI evolution.">
        <a href="#apply" className="btn btn-ghost">Apply now</a>
      </PageHero>

      <section className="py-[var(--section-gap)]">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2>Work on software that cities and teams use every day.</h2>
            <p className="mt-6 max-w-[48ch] text-ink/80">We are the software brand of Human Matrix Securite, building AI products for municipal corporations, enterprises and institutions. What you build here ends up in the hands of field supervisors, sector in-charges and commissioners.</p>
          </div>
          <dl className="border-b border-rule lg:col-span-6 lg:col-start-7">
            {values.map(({ t, d }) => (
              <div key={t} className="grid gap-2 border-t border-rule py-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <dt className="text-title font-semibold tracking-[-0.015em]">{t}</dt>
                <dd className="text-ink/80">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper-200 py-[var(--section-gap-s)]">
        <div className="container-x">
          <h2 className="mb-16 max-w-[22ch]">Real problems across a growing product family.</h2>
          <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {work.map(([t, d]) => (
              <div key={t} className="border-t-2 border-ink pt-6">
                <dt className="text-title font-semibold tracking-[-0.015em]">{t}</dt>
                <dd className="mt-3 text-ink/80">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="apply" className="py-[var(--section-gap)]">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2>Apply</h2>
            <p className="mt-6 max-w-[36ch] text-ink/80">Tell us about yourself and upload your resume. Fields marked * are required.</p>
          </div>
          <div className="stock p-6 sm:p-10 lg:col-span-7 lg:col-start-6"><CareersForm /></div>
        </div>
      </section>
    </>
  );
}
