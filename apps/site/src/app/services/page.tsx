import type { Metadata } from "next";
import { BrainCircuit, Gauge, MonitorSmartphone, Radio, ShieldCheck, Users, Wallet } from "lucide-react";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Magnetic } from "@/components/Magnetic";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Spot } from "@/components/Spot";
import { getSettings } from "@/lib/api";

export const metadata: Metadata = {
  title: "Services",
  description: "AI-driven solutions, website and app development, data security and real-time information from Apricity Digital.",
  alternates: { canonical: "/services" },
};

// Same service and benefit copy as the current site's Services page.
const services = [
  { icon: BrainCircuit, t: "AI-driven solutions", d: "Tailor-made AI solutions that streamline operations and improve efficiency: intelligent automation, machine learning models and AI systems that predict outcomes, optimise processes and personalise customer interactions." },
  { icon: MonitorSmartphone, t: "Websites and app development", d: "Responsive, user-centric websites and mobile applications, from e-commerce platforms to specialised mobile apps, built for performance, scalability and a good user experience." },
  { icon: ShieldCheck, t: "Advanced data security", d: "Encryption, secure storage and attention to recognised standards to protect information from cyber threats and unauthorised access, with preventive measures and continuous monitoring." },
  { icon: Radio, t: "Real-time information", d: "Updates from IoT devices to transactions delivered straight to your devices, so decisions are quicker and better informed." },
];

const solutions = [
  { t: "Deployment plan monitoring", d: "Real-time insight into worker deployment across sanitation beats, for accountability and clarity." },
  { t: "MRF digital monitoring", d: "Operations of a material recovery facility in a single digital view for data-driven decisions." },
];

const benefits = [
  { icon: Gauge, t: "Team performance monitoring", d: "Real-time dashboards give oversight of team activity and on-ground performance." },
  { icon: Users, t: "Streamlined workforce", d: "Digital deployment management helps reduce labour cost and improve productivity." },
  { icon: Wallet, t: "Cost reduction", d: "Intelligent routing reduces fuel expense and improves fleet utilisation." },
  { icon: BrainCircuit, t: "Smart analytics", d: "AI-driven insights refine collection routes for efficiency." },
  { icon: ShieldCheck, t: "Compliance ease", d: "Automated reporting aligns with regulatory requirements and reduces administrative effort." },
];

const steps = [
  { t: "Talk", d: "Tell us what you run and what you need to see. We suggest a product or a custom approach." },
  { t: "Go live", d: "We set up on your own data. Go-live takes days." },
  { t: "Review", d: "Once all workforce and locations are registered, measurable results appear in about 2 weeks." },
];

export default async function Services() {
  const settings = await getSettings();
  return (
    <>
      <PageHero title="Transforming challenges into opportunities with AI-driven solutions" lead="Driving innovation, empowering success.">
        <Magnetic><a href="#solutions" className="pill-secondary">See solutions</a></Magnetic>
      </PageHero>

      <section aria-labelledby="what-h" className="container-site py-18 lg:py-24">
        <Reveal>
          <h2 id="what-h" className="display-lg max-w-[18ch]">Four capabilities behind every product</h2>
          <p className="subhead mt-5 max-w-[52ch] text-ink-muted">We also apply them to custom requirements, so talk to us if your need does not fit a ready product.</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map(({ icon: Icon, t, d }, i) => (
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

      <section id="solutions" aria-labelledby="sol-h" className="container-site scroll-mt-20 py-18 lg:py-24">
        <Reveal>
          <h2 id="sol-h" className="display-lg max-w-[18ch]">Green-tech and sanitation operations</h2>
          <p className="subhead mt-5 max-w-[52ch] text-ink-muted">People, vehicles and facilities spread across a city, in one digital view, so accountability does not depend on phone calls and paper.</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {solutions.map((s, i) => (
            <li key={s.t}>
              <Reveal className="tile h-full p-8" delay={i * 0.08}>
                <h3 className="display-md">{s.t}</h3>
                <p className="mt-3 text-lg text-ink-muted">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <h3 className="display-md mt-18">Key benefits</h3>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, t, d }, i) => (
            <li key={t}>
              <Reveal className="tile h-full p-7" delay={(i % 3) * 0.08}>
                <Icon className="h-6 w-6 text-signal" aria-hidden />
                <h4 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{t}</h4>
                <p className="mt-2 text-ink-muted">{d}</p>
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
      </section>

      <ClosingCTA settings={settings} title="Talk to us about your requirement" />
    </>
  );
}
