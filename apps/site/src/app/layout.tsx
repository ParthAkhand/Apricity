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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-black">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer settings={settings} products={products} />
        </MotionProvider>
      </body>
    </html>
  );
}
