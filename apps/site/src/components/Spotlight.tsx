"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@apricity/shared";
import { Magnetic } from "./Magnetic";

export type Slide = { product: Product; href: string; external: boolean; visual: ReactNode };

/** One home-page band for the key platforms: ARIA tabs switch between slides (arrow keys move between tabs). */
export function Spotlight({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    const n = (i + slides.length) % slides.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const { product: p, href, external, visual } = slides[active];

  return (
    <section aria-labelledby="spotlight-h" className="container-site py-18 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="spotlight-h" className="display-lg max-w-[16ch]">Our key platforms</h2>
        <div role="tablist" aria-label="Key platforms" className="flex flex-wrap gap-2 rounded-full border border-hairline bg-surface-1 p-1.5">
          {slides.map((s, i) => (
            <button
              key={s.product.slug}
              ref={(el) => { tabs.current[i] = el; }}
              id={`spot-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls="spot-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(i + 1);
                if (e.key === "ArrowLeft") go(i - 1);
              }}
              className={`rounded-full px-5 py-2.5 transition-colors ${active === i ? "bg-white text-black" : "text-ink-muted hover:text-ink"}`}
            >
              {s.product.name}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={p.slug}
          id="spot-panel"
          role="tabpanel"
          aria-labelledby={`spot-tab-${active}`}
          data-motion
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-5">
            <p className="subhead max-w-[32ch]">{p.content.headline || p.tagline}</p>
            <p className="mt-4 max-w-[52ch] text-ink-muted">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.modules.map((m) => (
                <li key={m.title} className="rounded-full border border-hairline bg-surface-1 px-3.5 py-1.5 text-sm">{m.title}</li>
              ))}
            </ul>
            {p.content.steps.length > 0 ? (
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {p.content.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span aria-hidden className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-signal text-sm text-black">{i + 1}</span>
                    <span>
                      <span className="block font-semibold">{s.title}</span>
                      <span className="block text-sm text-ink-muted">{s.description}</span>
                    </span>
                  </li>
                ))}
              </ol>
            ) : null}
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="pill-primary">
                    Visit {p.name} <ArrowUpRight className="ml-1 inline h-4 w-4" aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={href} className="pill-primary">Explore {p.name}</Link>
                )}
              </Magnetic>
              <Magnetic><Link href={`/contact?product=${p.slug}#lead-form`} className="pill-secondary">Request a demo</Link></Magnetic>
            </div>
          </div>
          <div className="lg:col-span-7">{visual}</div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
