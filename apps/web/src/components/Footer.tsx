import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product, Settings } from "@apricity/shared";
import { productHref } from "@/lib/api";

/** Letter close: the company signs off with its parent, its address and its lines, then the page's real links. */
export function Footer({ settings: s, products }: { settings: Settings; products: Product[] }) {
  const link = "inline-block whitespace-nowrap py-1.5 text-ink/80 underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-accent-d";
  const head = "mb-2 text-sm font-medium text-muted";
  return (
    <footer className="border-t border-rule bg-paper-200">
      <div className="container-x grid gap-16 py-[var(--section-gap-s)] lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Image src="/apricity-logo.png" alt={s.name} width={64} height={53} />
          <p className="mt-6 max-w-[22ch] font-display text-section font-semibold leading-[1.05] tracking-[-0.03em]">{s.name} is a {s.parentCompany} company.</p>
          <address className="mt-10 grid gap-1 not-italic text-ink/80 sm:grid-cols-2 sm:gap-8">
            <p className="max-w-[28ch]">{s.address}</p>
            <p className="grid">
              <a className={link} href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a>
              <a className={link} href={`mailto:${s.email}`}>{s.email}</a>
            </p>
          </address>
        </div>
        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6 lg:pt-20">
          <nav aria-label="Products">
            <h2 className={head}>Products</h2>
            <ul>
              {products.map((p) => (
                <li key={p.id}>
                  {p.landingType === "EXTERNAL"
                    ? <a className={link} href={productHref(p)} target="_blank" rel="noopener noreferrer">{p.name}<ArrowUpRight size={14} className="ml-1 inline align-[-2px]" aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
                    : <Link className={link} href={productHref(p)}>{p.name}</Link>}
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className={head}>Company</h2>
            <ul>
              <li><Link className={link} href="/about">About</Link></li>
              <li><Link className={link} href="/products">Products</Link></li>
              <li><Link className={link} href="/services">Services</Link></li>
              <li><Link className={link} href="/careers">Careers</Link></li>
              <li><Link className={link} href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <h2 className={head}>Legal</h2>
            <ul>
              <li><Link className={link} href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link className={link} href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className={link} href="/support-policy">Support Policy</Link></li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="container-x flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule py-6 text-sm text-muted">
        <p>© 2026 by {s.name}. All Rights Reserved</p>
        <p>{s.tagline}</p>
      </div>
    </footer>
  );
}
