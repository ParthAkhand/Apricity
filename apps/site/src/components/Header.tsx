"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Magnetic } from "./Magnetic";

// Labels match their routes (the old Wix site did not).
const nav = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.001 });
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 8));
  useEffect(() => setOpen(false), [path]); // close the mobile menu after navigating

  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);
  const underlined = hover ?? nav.find((n) => isCurrent(n.href))?.href;

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-b border-hairline bg-canvas/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      {/* 5. Scroll progress */}
      <motion.div aria-hidden data-motion className="absolute inset-x-0 top-0 h-0.5 origin-left bg-signal" style={{ scaleX: progress }} />
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 rounded-full" aria-label="Apricity Digital, home">
          {/* Intrinsic 75:62 ratio (450x372 file); CSS sizes it so both dimensions change together. */}
          <Image src="/apricity-logo.png" alt="" width={75} height={62} className="h-8 w-auto shrink-0" priority />
          <span className="font-display text-lg font-semibold tracking-[-0.03em]">Apricity Digital</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex" onMouseLeave={() => setHover(null)}>
          <ul className="flex items-center gap-7">
            {nav.map((n) => (
              <li key={n.href} className="relative">
                <Link
                  href={n.href}
                  aria-current={isCurrent(n.href) ? "page" : undefined}
                  onMouseEnter={() => setHover(n.href)}
                  onFocus={() => setHover(n.href)}
                  onBlur={() => setHover(null)}
                  className="block py-2 text-[15px] text-ink-muted transition-colors hover:text-ink aria-[current=page]:text-ink"
                >
                  {n.label}
                </Link>
                {underlined === n.href ? (
                  <motion.span layoutId="nav-underline" aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                ) : null}
              </li>
            ))}
          </ul>
          <Magnetic>
            <Link href="/contact#lead-form" className="pill-primary min-h-11">Request a demo</Link>
          </Magnetic>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full bg-surface-1 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            data-motion
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-site pb-6 lg:hidden"
          >
            <ul>
              {nav.map((n) => (
                <li key={n.href} className="border-b border-hairline">
                  <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} className="block py-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ink-muted aria-[current=page]:text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact#lead-form" className="pill-primary mt-6 w-full">Request a demo</Link>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
