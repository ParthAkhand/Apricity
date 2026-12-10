import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getProducts, getSettings, telHref } from "@/lib/api";

export const metadata: Metadata = { title: "Contact", description: "Request a demo or get in touch with Apricity Digital.", alternates: { canonical: "/contact" } };

type Props = { searchParams: Promise<{ product?: string }> };

export default async function Contact({ searchParams }: Props) {
  const [s, products, { product }] = await Promise.all([getSettings(), getProducts(), searchParams]);
  const opts = products.map((p) => ({ slug: p.slug, name: p.name }));
  // ?product=<slug> preselects the product; unknown values fall back to a general enquiry.
  const preset = opts.some((o) => o.slug === product) ? product : "";
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
  const card = "flex items-start gap-4 rounded-card border border-hairline bg-surface-1 p-5 transition-colors hover:bg-surface-2";
  return (
    <>
      <PageHero title="Request a demo or get in touch" lead="Tell us about your organisation, ask a question or share feedback on our products. We will respond as soon as possible." />
      <section aria-label="Contact" className="container-site grid gap-10 pb-24 lg:grid-cols-12 lg:pb-32">
        <Reveal className="lg:col-span-8">
          <div id="lead-form" className="relative scroll-mt-24 overflow-hidden rounded-spot border border-hairline bg-surface-1 p-6 sm:p-10">
            <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 60% at 100% 0%, rgb(106 76 245 / 0.45), transparent 70%)" }} />
            <div className="relative">
              <h2 className="display-md mb-8">Your details</h2>
              <LeadForm products={opts} source="contact-page" defaultProduct={preset} />
            </div>
          </div>
        </Reveal>
        <address className="space-y-4 not-italic lg:col-span-4">
          <Reveal>
            <a className={card} href={telHref(s.phone)}>
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
              <span><span className="block text-sm text-ink-muted">Phone</span><span className="num text-lg">{s.phone}</span></span>
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <a className={card} href={`mailto:${s.email}`}>
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
              <span><span className="block text-sm text-ink-muted">Email</span><span className="text-lg">{s.email}</span></span>
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <a className={card} href={map} target="_blank" rel="noopener noreferrer">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
              <span>
                <span className="block text-sm text-ink-muted">{s.name}</span>
                <span className="text-lg">{s.address}</span>
                <span className="mt-2 flex items-center gap-1 font-medium text-signal">View on map <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </Reveal>
        </address>
      </section>
    </>
  );
}
