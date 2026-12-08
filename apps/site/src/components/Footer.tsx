import Image from "next/image";
import Link from "next/link";
import type { Product, Settings } from "@apricity/shared";
import { isExternal, productHref, telHref } from "@/lib/api";

const company = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];
const legal = [
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/support-policy", label: "Support Policy" },
];

export function Footer({ settings: s, products }: { settings: Settings; products: Product[] }) {
  const link = "inline-block py-1.5 text-ink-muted transition-colors hover:text-ink";
  const head = "mb-3 text-sm font-medium text-ink";
  return (
    <footer className="border-t border-hairline text-sm">
      <div className="container-site grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          {/* Logo is amber + grey on transparent: 10.1:1 and 5.6:1 on the canvas, so it is used as-is. */}
          <Image src="/apricity-logo.png" alt={s.name} width={73} height={60} />
          <p className="mt-5 max-w-xs text-base">{s.name} is a {s.parentCompany} company.</p>
          <p className="mt-2 text-ink-muted">{s.brandLine}</p>
        </div>
        <nav aria-label="Products" className="md:col-span-3">
          <h2 className={head}>Products</h2>
          <ul>
            {products.map((p) => (
              <li key={p.id}>
                {isExternal(p) ? (
                  <a className={link} href={productHref(p)} target="_blank" rel="noopener noreferrer">
                    {p.name}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link className={link} href={productHref(p)}>{p.name}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="md:col-span-2">
          <h2 className={head}>Company</h2>
          <ul>{company.map((l) => <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <div className="md:col-span-3">
          <nav aria-label="Legal">
            <h2 className={head}>Legal</h2>
            <ul>{legal.map((l) => <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
          <address className="mt-8 not-italic">
            <h2 className={head}>Contact</h2>
            <p className="text-ink-muted">{s.address}</p>
            <a className={`${link} num mt-1`} href={telHref(s.phone)}>{s.phone}</a>
            <br />
            <a className={link} href={`mailto:${s.email}`}>{s.email}</a>
          </address>
        </div>
      </div>
      <div className="container-site border-t border-hairline py-6 text-ink-muted">
        © 2026 by {s.name}. All Rights Reserved
      </div>
    </footer>
  );
}
