import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const internal = (await getProducts()).filter((p) => p.landingType === "INTERNAL");
  const paths = ["", "/products", ...internal.map((p) => `/products/${p.slug}`), "/services", "/about", "/contact", "/careers", "/privacy-policy", "/terms-and-conditions", "/support-policy"];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : p.startsWith("/products") ? 0.8 : 0.5 }));
}
