import type { Metadata } from "next";
import Link from "next/link";
import { BrainCircuit, MonitorSmartphone, Radio, ShieldCheck } from "lucide-react";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Magnetic } from "@/components/Magnetic";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { Spot, hueOf, tint } from "@/components/Spot";
import { getProducts, getSettings, isExternal, productHref } from "@/lib/api";

export const metadata: Metadata = {
  title: "Services",
  description:
    "What Apricity Digital does, in plain words: software that shows city commissioners, institutions and companies what is happening on the ground, with photo proof.",
  alternates: { canonical: "/services" },
};

// Written for a first-time visitor with no tech background: each part answers "what would I ask, and what would I see?".
const parts = [
  {
    id: "cities",
    label: "For cities",
    title: "For Municipal Commissioners, IAS officers and city teams",
    who: ["Municipal Commissioners and Additional Commissioners", "IAS officers heading a Nagar Nigam or ULB", "Health officers and Sector In-charges", "Sanitary Inspectors and field supervisors"],
    pairs: [
      { ask: "Pragati 50 asks for a cleanliness score for every ward. Can you show it?", see: "Every ward gets a score on one screen. Tap a score and you see the photos behind it." },
      { ask: "Did the sweepers and drivers really come to work today?", see: "Staff mark attendance with their face on a phone at the work site, with the time and place recorded. You see planned versus actual staff, ward by ward." },
      { ask: "Is this toilet, litter bin or beat really clean?", see: "A field supervisor takes a geo-tagged photo. AI gives a hygiene score from 1 to 10. The Sector In-charge approves it, and the Commissioner reviews it." },
      { ask: "How do I know every asset gets checked?", see: "Each Daroga covers 20% of assigned assets daily, and the SI checks and approves 20% of those reports daily. This gives 100% coverage 5 times a month." },
      { ask: "Are the garbage vehicles and the recovery plant working?", see: "Collection and vehicle monitoring, and a digital record of the Material Recovery Facility from the gate to the sale." },
    ],
    note: "Go-live on your city's own data takes days. Measurable results appear in about 2 weeks, once all workforce and locations are registered.",
    products: ["matrix-track-2", "matrix-track", "mrf-management"],
  },
  {
    id: "institutions",
    label: "For institutions",
    title: "For universities, schools, hospitals and campuses",
    who: ["Registrars and campus administrators", "Estate and facility heads", "Security heads and guard supervisors", "Principals and heads of department"],
    pairs: [
      { ask: "Taking attendance in every classroom wastes time.", see: "Mark a whole class with one photo using group face attendance, or one person at a time." },
      { ask: "Are the guards really doing their night rounds?", see: "Guards scan QR codes at fixed checkpoints on each round. GPS confirms they were there, and a live map shows every patrol. Missed or rushed rounds are flagged." },
      { ask: "Complaints about rooms and buildings get lost.", see: "Every complaint and maintenance request is tracked, from the campus down to the room." },
      { ask: "Who is allowed into which building or room?", see: "Access is set by role, down to individual rooms." },
    ],
    note: "",
    products: ["matrix-estate", "matrix-track"],
  },
  {
    id: "enterprises",
    label: "For companies",
    title: "For companies, facility operators and recycling plants",
    who: ["Business heads and HR teams", "Facility managers with many sites", "Material Recovery Facility operators and plant heads"],
    pairs: [
      { ask: "Are my field staff on site?", see: "Face attendance with the location recorded, wherever the work happens, plus leave management." },
      { ask: "We have many sites and vendors, and no single view.", see: "One dashboard for every site: guard patrols, complaints, services and contracts." },
      { ask: "Our plant runs on weighbridge slips, sorting sheets and cash books.", see: "Every truck, bale and bill is kept on one record, with daily dashboards and WhatsApp summaries." },
    ],
    note: "",
    products: ["matrix-track", "matrix-estate", "mrf-management"],
  },
  {
    id: "homes",
    label: "For homes",
    title: "For homes and businesses that need a service today",
    who: ["Households", "Shops and offices"],
    pairs: [
      { ask: "I need my sofa or water tank cleaned, a maid, an electrician or a driver.", see: "Book it on demand through Insstanto." },
      { ask: "We need security guards for a site or an event.", see: "Insstanto also arranges physical security." },
    ],
    note: "",
    products: ["insstanto"],
  },
];

// Same capability copy as the current site's Services page.
const capabilities = [
  { icon: BrainCircuit, t: "AI-driven solutions", d: "Tailor-made AI solutions that streamline operations and improve efficiency: intelligent automation, machine learning models and AI systems that predict outcomes, optimise processes and personalise customer interactions." },
  { icon: MonitorSmartphone, t: "Websites and app development", d: "Responsive, user-centric websites and mobile applications, from e-commerce platforms to specialised mobile apps, built for performance, scalability and a good user experience." },
  { icon: ShieldCheck, t: "Advanced data security", d: "Encryption, secure storage and attention to recognised standards to protect information from cyber threats and unauthorised access, with preventive measures and continuous monitoring." },
  { icon: Radio, t: "Real-time information", d: "Updates from IoT devices to transactions delivered straight to your devices, so decisions are quicker and better informed." },
];

const ground = [
  { t: "On the ground", d: "A worker or supervisor uses a simple phone app: a face for attendance, a photo for a check." },
  { t: "Proof attached", d: "Every entry carries the time and the place, so it can be trusted later." },
  { t: "On one screen", d: "The person in charge sees it all on one dashboard, and can open any number to see the proof." },
];

const steps = [
  { t: "Talk", d: "Tell us what you run and what you need to see. We suggest a product or a custom approach." },
  { t: "Go live", d: "We set up on your own data. Go-live takes days." },
  { t: "Review", d: "Once all workforce and locations are registered, measurable results appear in about 2 weeks." },
];

export default async function Services() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  return (
    <>
      <PageHero
        title="Our services: attendance, inspections and dashboards"
        lead="We make phone apps and dashboards that show the people in charge what is really happening on the ground: who came to work, what was cleaned, and what was checked. Every number comes with a photo, a time and a place."
      >
        <nav aria-label="Choose who you are" className="flex flex-wrap gap-3">
          {parts.map((p) => (
            <Magnetic key={p.id}><a href={`#${p.id}`} className="pill-secondary">{p.label}</a></Magnetic>
          ))}
          <Magnetic><a href="#custom" className="pill-secondary">Custom software</a></Magnetic>
        </nav>
      </PageHero>

      <section aria-labelledby="ground-h" className="container-site py-18 lg:py-24">
        <Reveal>
          <h2 id="ground-h" className="display-lg max-w-[18ch]">How it works, in three steps</h2>
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {ground.map((s, i) => (
            <li key={s.t}>
              <Reveal className="h-full" delay={i * 0.08}>
                <Spot hue={i}>
                  <span className="num grid h-10 w-10 place-items-center rounded-full bg-black/30 font-medium" aria-hidden>{i + 1}</span>
                  <h3 className="display-md mt-8">{s.t}</h3>
                  <p className="mt-3 text-lg">{s.d}</p>
                </Spot>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {parts.map((part, n) => {
        const list = part.products.flatMap((slug) => products.filter((p) => p.slug === slug));
        return (
          <section key={part.id} id={part.id} aria-labelledby={`${part.id}-h`} className="container-site scroll-mt-20 border-t border-hairline py-18 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="font-display text-sm text-ink-muted">
                  {String(n + 1).padStart(2, "0")} / {part.label}
                </p>
                <h2 id={`${part.id}-h`} className="display-lg mt-4 max-w-[16ch]">{part.title}</h2>
                <h3 className="mt-8 text-lg font-semibold">Who this is for</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {part.who.map((w) => (
                    <li key={w} className="rounded-full border border-hairline px-3 py-1 text-sm text-ink-muted">{w}</li>
                  ))}
                </ul>
              </Reveal>
              <ol className="space-y-4 lg:col-span-7">
                {part.pairs.map((p, i) => (
                  <li key={p.ask}>
                    <Reveal delay={i * 0.05}>
                      {/* Section hue tint, so the Q&A cards belong to their section instead of sitting grey. */}
                      <div className="grid gap-4 rounded-card border p-6 sm:grid-cols-2 sm:gap-6" style={{ background: tint(hueOf(n)), borderColor: `rgb(${hueOf(n)} / 0.35)` }}>
                        <div>
                          <p className="text-sm text-ink-muted">You ask</p>
                          <p className="mt-2 text-lg font-semibold leading-snug">{p.ask}</p>
                        </div>
                        <div>
                          <p className="text-sm text-ink-muted">You see</p>
                          <p className="mt-2 text-lg leading-snug">{p.see}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
                {part.note ? <li className="px-1 pt-2 text-ink-muted">{part.note}</li> : null}
              </ol>
            </div>
            {list.length > 0 ? (
              <>
                <h3 className="display-md mt-16">The products behind it</h3>
                <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((p, i) => (
                    <li key={p.id}>
                      <Reveal className="h-full" delay={i * 0.08}>
                        <ProductCard product={p} href={productHref(p)} external={isExternal(p)} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>
        );
      })}

      <section id="custom" aria-labelledby="custom-h" className="container-site scroll-mt-20 border-t border-hairline py-18 lg:py-24">
        <Reveal>
          <h2 id="custom-h" className="display-lg max-w-[18ch]">Need something that is not on this list?</h2>
          <p className="subhead mt-5 max-w-[52ch] text-ink-muted">We also build custom software. These four capabilities sit behind every product we make.</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {capabilities.map(({ icon: Icon, t, d }, i) => (
            <li key={t}>
              <Reveal className="h-full" delay={(i % 2) * 0.08}>
                <Spot hue={i}>
                  <Icon className="h-7 w-7" aria-hidden />
                  <h3 className="display-md mt-10">{t}</h3>
                  <p className="mt-3 text-lg">{d}</p>
                </Spot>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="work-h" className="container-site py-18 lg:py-24">
        <Reveal>
          <h2 id="work-h" className="display-lg max-w-[16ch]">From first call to first result</h2>
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t}>
              <Reveal className="tile h-full p-7" delay={i * 0.08}>
                <span className="num grid h-10 w-10 place-items-center rounded-full bg-signal font-medium text-black" aria-hidden>{i + 1}</span>
                <h3 className="display-md mt-6">{s.t}</h3>
                <p className="mt-3 text-lg text-ink-muted">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-lg">
          Not sure which part fits you? <Link href="/contact#lead-form" className="link">Tell us what you run</Link> and we will suggest one.
        </p>
      </section>

      <ClosingCTA settings={settings} title="Talk to us about your requirement" />
    </>
  );
}
