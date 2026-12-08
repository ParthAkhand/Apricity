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
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.id} className={i === 0 ? "md:col-span-2" : undefined}>
              <Reveal className="h-full" delay={(i % 3) * 0.08}>
                <ProductCard product={p} href={productHref(p)} external={isExternal(p)} wide={i === 0} />
              </Reveal>
            </li>
          ))}
        </ul>
        {products.length === 0 ? <p className="subhead text-ink-muted">No products are published right now. Contact us to hear what we are building.</p> : null}
      </section>
      <ClosingCTA settings={settings} />
    </>
  );
}
