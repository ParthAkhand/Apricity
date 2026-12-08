import type { Metadata } from "next";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getProducts, getSettings, isExternal, productHref } from "@/lib/api";

export const metadata: Metadata = {
  title: "Products",
  description: "Software from Apricity Digital for municipal corporations, enterprises and institutions.",
  alternates: { canonical: "/products" },
};

export default async function Products() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  return (
    <>
      <PageHero title="Products for the field and the control room" lead="Every product we build and support. Products with their own site open in a new tab." />
      <section aria-label="All products" className="container-site pb-18 lg:pb-24">
        {/* One row per product, separated by a rule, so each product reads on its own. */}
        <ol className="divide-y divide-hairline border-y border-hairline">
          {products.map((p, i) => {
            const external = isExternal(p);
            return (
              <li key={p.id} className="py-12 lg:py-20">
                <Reveal className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                    <ProductCard product={p} href={productHref(p)} external={external} />
                  </div>
                  <div className="lg:col-span-7">
                    <p className="font-display text-sm text-ink-muted">
                      {String(i + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
                    </p>
                    <h2 className="sr-only">{p.name}</h2>
                    {p.summary ? <p className="subhead mt-4 max-w-[46ch]">{p.summary}</p> : null}
                    {p.audience.length ? (
                      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Who ${p.name} is for`}>
                        {p.audience.map((a) => (
                          <li key={a} className="rounded-full border border-hairline px-3 py-1 text-sm text-ink-muted">{a}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
        {products.length === 0 ? <p className="subhead text-ink-muted">No products are published right now. Contact us to hear what we are building.</p> : null}
      </section>
      <ClosingCTA settings={settings} />
    </>
  );
}
