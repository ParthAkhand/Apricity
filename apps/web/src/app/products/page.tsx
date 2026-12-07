import type { Metadata } from "next";
import { getProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { CloseBand } from "@/components/CloseBand";

export const metadata: Metadata = { title: "Products", description: "Matrix Track 2.0, Matrix Track and Insstanto from Apricity Digital." };

export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <PageHero eyebrow="Products" title="Our products" lead="Software for municipal field operations, workforce attendance and everyday services. Pick a product to see what it does, who it is for and how it works." />
      <section className="py-[var(--section-gap-s)]">
        <div className="container-x">
          <ul className="border-b border-rule">
            {products.map((p, i) => <li key={p.id}><ProductCard product={p} level={2} lead={i === 0} detail /></li>)}
          </ul>
        </div>
      </section>

      <section className="bg-paper-200 py-[var(--section-gap)]">
        <div className="container-x">
          <h2 className="mb-16 max-w-[24ch]">Start with attendance. Grow into a command centre.</h2>
          <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
            {[
              ["Matrix Track", "Our face-attendance app. It handles 1:1 and 1:N group attendance, geotagging and leave management, for field crews, classrooms and offices. It is also the entry module of Matrix Track 2.0."],
              ["Matrix Track 2.0", "The full operations suite. It brings Matrix Track attendance together with Swachh Parvv, Task Force, MRF and processing, Survekshan and a command dashboard with a Commissioner View."],
              ["Insstanto", "A separate on-demand services marketplace for homes and businesses. It lives on its own site, so its card opens insstanto.com in a new tab."],
            ].map(([t, d], i) => (
              <li key={t} className="border-t-2 border-ink pt-6">
                <span className="fig text-2xl text-ink/70">{i + 1}</span>
                <h3 className="mt-6">{t}</h3>
                <p className="mt-3 max-w-[40ch] text-ink/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CloseBand title="Not sure which product fits?" line="Tell us what you run and what you need to see. We will point you to the right starting point." products={products.map((p) => ({ slug: p.slug, name: p.name }))} />
    </>
  );
}
