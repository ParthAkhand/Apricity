import type { Metadata, Viewport } from "next";
import { Inter, Mona_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { getProducts, getSettings } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

const display = Mona_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Apricity Digital | Smart city software, face attendance and command centre", template: "%s | Apricity Digital" },
  description:
    "Apricity Digital, a Human Matrix Securite company in Indore, builds software for municipal corporations, enterprises and institutions: Matrix Track 2.0 and Matrix Track.",
  // The OG image comes from app/opengraph-image.tsx and the icons from app/icon.png and app/apple-icon.png.
  openGraph: { type: "website", siteName: "Apricity Digital", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#232428" };

// Runs before first paint: marks JS as present so reveal CSS may hide unseen blocks (globals.css).
const JS_FLAG = "document.documentElement.classList.add('js')";
// Runs at the end of <body>, before hydration: reveals [data-reveal] blocks as they enter the viewport, including
// blocks added later by client navigation. Without IntersectionObserver everything is shown at once.
const REVEAL = `(function(){var s=function(e){e.setAttribute('data-shown','')};
if(!('IntersectionObserver' in window)){document.querySelectorAll('[data-reveal]').forEach(s);document.documentElement.classList.remove('js');return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){s(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
var scan=function(){document.querySelectorAll('[data-reveal]:not([data-shown])').forEach(function(el){io.observe(el)})};
scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})})()`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  // Organization structured data, built from the same settings the footer shows.
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.name,
    url: SITE_URL,
    logo: `${SITE_URL}/apricity-logo.png`,
    email: settings.email,
    telephone: settings.phone.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "IN" },
    founder: { "@type": "Person", name: settings.founder.name, jobTitle: settings.founder.title },
    parentOrganization: { "@type": "Organization", name: settings.parentCompany },
  };
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-black">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer settings={settings} products={products} />
        </MotionProvider>
        <script dangerouslySetInnerHTML={{ __html: REVEAL }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
