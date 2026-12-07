import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/Toaster";
import { getProducts, getSettings } from "@/lib/api";

// General Sans (Fontshare, free licence), self-hosted: the one face for display and body. Geist Mono only for figures.
const general = localFont({
  src: [
    { path: "./fonts/GeneralSans-400.woff2", weight: "400" },
    { path: "./fonts/GeneralSans-500.woff2", weight: "500" },
    { path: "./fonts/GeneralSans-600.woff2", weight: "600" },
  ],
  variable: "--font-general-sans",
  display: "swap",
});
const mono = Geist_Mono({ subsets: ["latin"], weight: "400", variable: "--font-geist-mono", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Apricity Digital | Smart City Software, Face Attendance & Command Centre, Indore", template: "%s | Apricity Digital" },
  description:
    "Apricity Digital, a Human Matrix Securite company in Indore, builds AI-driven software for cities and enterprises: Matrix Track 2.0 command centre and Matrix Track face attendance.",
  keywords: ["Apricity Digital", "Matrix Track", "Matrix Track 2.0", "face attendance app", "smart city software", "municipal sanitation monitoring", "Human Matrix Securite", "Indore"],
  alternates: { canonical: "/" },
  openGraph: { siteName: "Apricity Digital", type: "website", locale: "en_IN", images: ["/apricity-logo.png"] },
  twitter: { card: "summary", images: ["/apricity-logo.png"] },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  const opts = products.map((p) => ({ slug: p.slug, name: p.name }));
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.name,
    url: SITE_URL,
    logo: `${SITE_URL}/apricity-logo.png`,
    email: settings.email,
    telephone: settings.phone,
    address: { "@type": "PostalAddress", streetAddress: settings.address },
    parentOrganization: { "@type": "Organization", name: settings.parentCompany },
    founder: { "@type": "Person", name: settings.founder.name, jobTitle: settings.founder.title },
  };
  // WebSite entity helps Google show "Apricity Digital" as the site name for brand searches.
  const siteLd = { "@context": "https://schema.org", "@type": "WebSite", name: settings.name, alternateName: "Apricity Digital India", url: SITE_URL };
  return (
    <html lang="en" className={`${general.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[400] focus:rounded-stock focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />
        <Header products={opts} />
        <main id="main">{children}</main>
        <Footer settings={settings} products={products} />
        <Toaster />
      </body>
    </html>
  );
}
