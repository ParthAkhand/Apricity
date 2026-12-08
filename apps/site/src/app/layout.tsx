import type { Metadata, Viewport } from "next";
import { Inter, Mona_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { getProducts, getSettings } from "@/lib/api";

const display = Mona_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Full SEO set (OG image, JSON-LD) lands in phase 5.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Apricity Digital | Smart city software, face attendance and command centre", template: "%s | Apricity Digital" },
  description:
    "Apricity Digital, a Human Matrix Securite company in Indore, builds software for municipal corporations, enterprises and institutions: Matrix Track 2.0 and Matrix Track.",
};

export const viewport: Viewport = { themeColor: "#090909" };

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
      </body>
    </html>
  );
}
