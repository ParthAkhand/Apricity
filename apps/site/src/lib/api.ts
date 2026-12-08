import { legalPages, seedProducts, seedSettings, type Product, type Settings } from "@apricity/shared";

// Same contract as apps/web/src/lib/api.ts, re-written here (apps/site must not import from apps/web).
const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/** Parsed JSON, null on 404; throws on network or 5xx so callers fall back to seed data. */
async function get<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_URL}/api/v1${path}`, { next: { revalidate: 60, tags: ["content"] } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status}`);
  return (await res.json()) as T;
}

// Seeded fallback keeps the demo alive when the API is down.
const seed: Product[] = seedProducts
  .filter((p) => p.published)
  .map((p) => ({ ...p, id: p.slug }))
  .sort((a, b) => a.order - b.order);

export async function getProducts(): Promise<Product[]> {
  try {
    return (await get<Product[]>("/products")) ?? [];
  } catch {
    return seed;
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    return await get<Product>(`/products/${slug}`);
  } catch {
    return seed.find((p) => p.slug === slug) ?? null;
  }
}

export async function getSettings(): Promise<Settings> {
  try {
    return (await get<Settings>("/settings")) ?? seedSettings;
  } catch {
    return seedSettings;
  }
}

export async function getPage(slug: string): Promise<{ title: string; body: string } | null> {
  try {
    return await get<{ title: string; body: string }>(`/pages/${slug}`);
  } catch {
    return legalPages[slug] ?? null;
  }
}

/** EXTERNAL products never get an internal page; their links go to externalUrl. */
export const isExternal = (p: Product) => p.landingType === "EXTERNAL" && !!p.externalUrl;
export const productHref = (p: Product) => (isExternal(p) ? p.externalUrl! : `/products/${p.slug}`);
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
