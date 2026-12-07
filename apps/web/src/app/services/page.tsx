import type { Metadata } from "next";
import { getProducts } from "@/lib/api";
import { PageHero } from "@/components/PageHero";
import { ModuleExplorer } from "@/components/ModuleExplorer";
import { CloseBand } from "@/components/CloseBand";

export const metadata: Metadata = { title: "Services", description: "AI-driven solutions, website and app development, data security and real-time information from Apricity Digital." };

const services = [
  { b: ["Intelligent automation", "Machine learning models", "Systems that predict outcomes", "Personalised customer interactions"], t: "AI-driven solutions", d: "Tailor-made AI solutions that streamline operations and improve efficiency across business sectors: intelligent automation, machine learning models and AI systems that predict outcomes, optimise processes and personalise customer interactions." },
  { b: ["E-commerce platforms", "Specialised mobile apps", "Built for performance and scale", "User-centric design"], t: "Websites and app development", d: "Responsive, user-centric websites and mobile applications, from e-commerce platforms to specialised mobile apps, built for performance, scalability and a good user experience." },
  { b: ["Encryption", "Secure storage", "Preventive measures", "Continuous monitoring"], t: "Advanced data security", d: "Encryption, secure storage and attention to recognised standards to protect information from cyber threats and unauthorised access, with preventive measures and continuous monitoring." },
  { b: ["IoT device updates", "Transactions as they happen", "Delivered to your devices", "Faster, better-informed decisions"], t: "Real-time information", d: "Updates from IoT devices to transactions delivered straight to your devices, so decisions are quicker and better informed." },
];

const benefits = [
  { t: "Team performance monitoring", d: "Real-time dashboards give oversight of team activity and on-ground performance." },
  { t: "Streamlined workforce", d: "Digital deployment management helps reduce labour cost and improve productivity." },
  { t: "Cost reduction", d: "Intelligent routing reduces fuel expense and improves fleet utilisation." },
  { t: "Smart analytics", d: "AI-driven insights refine collection routes for efficiency." },
  { t: "Compliance ease", d: "Automated reporting aligns with regulatory requirements and reduces administrative effort." },
];

const solutions = [
  { title: "Deployment plan monitoring", description: "Real-time insight into worker deployment across sanitation beats, for accountability and clarity." },
  { title: "MRF digital monitoring", description: "Operations of a material recovery facility in a single digital view for data-driven decisions." },
];

export default async function Services() {
  const products = await getProducts();
  const opts = products.map((p) => ({ slug: p.slug, name: p.name }));
  return (
    <>
      <PageHero eyebrow="Apricity services" title="Transforming challenges into opportunities with AI-driven solutions." lead="Driving innovation, empowering success.">
        <a href="#solutions" className="btn btn-ghost">See solutions</a>
      </PageHero>

      <section className="py-[var(--section-gap)]">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 className="lg:col-span-6">Four capabilities behind every product.</h2>
            <p className="max-w-[48ch] text-ink/80 lg:col-span-5 lg:col-start-8 lg:self-end">The products on this site are built on the same four capabilities. We also apply them to custom requirements, so talk to us if your need does not fit a ready product.</p>
          </div>
          <dl className="mt-20 border-b border-rule">
            {services.map(({ t, d, b }) => (
              <div key={t} className="grid gap-4 border-t border-rule py-10 lg:grid-cols-12 lg:gap-8">
                <dt className="text-title font-semibold tracking-[-0.015em] lg:col-span-4">{t}</dt>
                <dd className="max-w-[56ch] text-ink/80 lg:col-span-5">{d}</dd>
                <dd className="lg:col-span-3"><ul className="grid gap-1 text-sm text-ink/75">{b.map((x) => <li key={x}>{x}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="solutions" className="bg-paper-200 py-[var(--section-gap)]">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 className="lg:col-span-6">Green-tech and sanitation operations</h2>
            <p className="max-w-[48ch] text-ink/80 lg:col-span-5 lg:col-start-8 lg:self-end">Sanitation and waste operations run on people, vehicles and facilities spread across a city. These solutions put them in one digital view, so that accountability and clarity do not depend on phone calls and paper.</p>
          </div>
          <div className="mt-16"><ModuleExplorer modules={solutions} /></div>
          <h3 className="mt-24 text-section">Key benefits</h3>
          <dl className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ t, d }) => (
              <div key={t} className="border-t border-rule-2 py-6">
                <dt className="text-lg font-semibold">{t}</dt>
                <dd className="mt-2 text-ink/80">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-[var(--section-gap)]">
        <div className="container-x">
          <h2 className="mb-16">From first call to first result.</h2>
          <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
            {[
              ["Talk", "Tell us what you run and what you need to see. We suggest a product or a custom approach."],
              ["Go live", "We set up on your own data. Go-live takes days, not months."],
              ["Review", "Once all workforce and locations are registered, measurable results appear in about 2 weeks."],
            ].map(([t, d], i) => (
              <li key={t} className="border-t-2 border-ink pt-6">
                <span className="fig text-2xl text-ink/70">{i + 1}</span>
                <h3 className="mt-6">{t}</h3>
                <p className="mt-3 max-w-[36ch] text-ink/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CloseBand title="Talk to us about your requirement" line="Share what you need and we will come back with the right starting point." products={opts} />
    </>
  );
}
