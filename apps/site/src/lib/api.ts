import { legalPages, seedProducts, seedSettings, type Product, type Settings } from "@apricity/shared";

// No backend: products, settings and legal text live in packages/shared/src (seed.ts, legal.ts).
// Edit them there and redeploy. Kept async so pages need no change if a data source returns later.
const products: Product[] = seedProducts
  .filter((p) => p.published)
  .map((p) => ({ ...p, id: p.slug }))
  .sort((a, b) => a.order - b.order);

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getSettings(): Promise<Settings> {
  return seedSettings;
}

export async function getPage(slug: string): Promise<{ title: string; body: string } | null> {
  return legalPages[slug] ?? null;
}

/** EXTERNAL products never get an internal page; their links go to externalUrl. */
export const isExternal = (p: Product) => p.landingType === "EXTERNAL" && !!p.externalUrl;
export const productHref = (p: Product) => (isExternal(p) ? p.externalUrl! : `/products/${p.slug}`);
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
