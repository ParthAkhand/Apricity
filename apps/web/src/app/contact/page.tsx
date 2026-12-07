import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getProducts, getSettings } from "@/lib/api";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Apricity Digital." };

export default async function Contact() {
  const [s, products] = await Promise.all([getSettings(), getProducts()]);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
  const row = "grid gap-1 border-t border-rule py-6";
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" lead="Reach out, share a question or provide feedback on our products. We will respond as soon as possible." />
      <section className="py-[var(--section-gap-s)]">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
          <address className="not-italic lg:col-span-4">
            <div className={row}>
              <span className="text-sm text-muted">Phone</span>
              <a className="link text-title font-medium" href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a>
            </div>
            <div className={row}>
              <span className="text-sm text-muted">Email</span>
              <a className="link text-title font-medium" href={`mailto:${s.email}`}>{s.email}</a>
            </div>
            <div className={`${row} border-b`}>
              <span className="text-sm text-muted">{s.name}</span>
              <span className="text-lg">{s.address}</span>
              <a className="link mt-2 inline-flex items-center gap-1 self-start font-medium" href={map} target="_blank" rel="noopener noreferrer">View on map<ArrowUpRight size={16} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </address>
          <div className="stock p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <LeadForm products={products.map((p) => ({ slug: p.slug, name: p.name }))} source="contact-page" />
          </div>
        </div>
      </section>

      <section className="bg-paper-200 py-[var(--section-gap-s)]">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <h2 className="lg:col-span-4">Tell us what you need.</h2>
          <dl className="border-b border-rule-2 lg:col-span-7 lg:col-start-6">
            {[
              { t: "A product demo", d: "Tell us your organisation, your role and the product you want to see. Matrix Track 2.0, Matrix Track or both." },
              { t: "A question or feedback", d: "Share a question about our products or feedback on what you have seen. We will respond as soon as possible." },
              { t: "A direct conversation", d: "Prefer to talk? Call or email using the details above and mention which product you are interested in." },
            ].map(({ t, d }) => (
              <div key={t} className="grid gap-2 border-t border-rule-2 py-8 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="text-title font-semibold tracking-[-0.015em]">{t}</dt>
                <dd className="text-ink/80">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
