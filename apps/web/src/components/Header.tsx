"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { DemoButton } from "./DemoButton";

const nav = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

/** Floating pill on the desk: a cotton sheet that casts a little deeper once the page scrolls under it. */
export function Header({ products }: { products: { slug: string; name: string }[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const active = (h: string) => path === h || path.startsWith(`${h}/`);
  const linkCls = (h: string) =>
    `rounded-stock px-3 py-2 text-[0.9375rem] font-medium underline-offset-[6px] transition-colors duration-200 hover:text-ink ${active(h) ? "text-ink underline decoration-accent-d decoration-2" : "text-ink/70"}`;
  return (
    <header className="sticky top-0 z-[300] pt-3">
      <div className="container-x">
        <div className={`stock flex h-16 items-center justify-between gap-4 !rounded-2xl pl-5 pr-2 transition-shadow duration-200 ${scrolled ? "!shadow-[var(--edge-stock),var(--cast-stock-lift)]" : ""}`}>
          <Link href="/" aria-label="Apricity Digital home" className="flex shrink-0 items-center gap-2 rounded-stock">
            <Image src="/apricity-logo.png" alt="" width={34} height={28} priority />
            <span className="whitespace-nowrap font-display text-lg font-semibold tracking-[-0.02em]">Apricity Digital</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={linkCls(n.href)}>{n.label}</Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <DemoButton products={products} className="btn btn-dark !min-h-[44px]" />
          </div>
          <button type="button" className="grid h-12 w-12 place-items-center rounded-stock lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="stock settle mt-2 grid gap-1 p-3 lg:hidden">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined}
                className={`rounded-stock px-3 py-3 text-base font-medium ${active(n.href) ? "bg-paper-200 text-ink" : "text-ink/80"}`}>{n.label}</Link>
            ))}
            <DemoButton products={products} className="btn btn-dark mt-2" />
          </nav>
        )}
      </div>
    </header>
  );
}
