// Public origin for canonical URLs, the sitemap and structured data. Set NEXT_PUBLIC_SITE_URL per environment.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.apricitydigital.in").replace(/\/$/, "");
