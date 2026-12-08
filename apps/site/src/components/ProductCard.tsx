"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Product } from "@apricity/shared";
import { HUES } from "./Spot";


type Props = { product: Product; href: string; external: boolean; wide?: boolean };

/** 4. Fully clickable spotlight card: pointer glow + up to 6deg tilt. External products open in a new tab. */
export function ProductCard({ product: p, href, external, wide }: Props) {
  // Hue by product order, so products added to the seed data cycle the list.
  const hue = HUES[(Math.max(p.order, 1) - 1) % HUES.length];
  const [lit, setLit] = useState(false);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
  const glowX = useSpring(useTransform(px, [0, 1], ["-50%", "50%"]), spring);
  const glowY = useSpring(useTransform(py, [0, 1], ["-50%", "50%"]), spring);

  const body = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(70% 80% at 100% 0%, rgb(${hue} / 0.6), transparent 70%)` }} />
      <motion.span
        aria-hidden
        data-motion
        className="pointer-events-none absolute inset-0"
        style={{ x: glowX, y: glowY, background: `radial-gradient(35% 45% at 50% 50%, rgb(${hue} / 0.55), transparent)` }}
        animate={{ opacity: lit ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative flex h-full flex-col justify-between gap-16">
        <span className="flex items-center justify-between gap-4 text-sm">
          <span>{external ? new URL(href).host.replace(/^www\./, "") : "Product page"}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-black/30">
            {external ? <ArrowUpRight className="h-5 w-5" aria-hidden /> : <ArrowRight className="h-5 w-5" aria-hidden />}
          </span>
        </span>
        <span>
          <span className="display-md block">{p.name}</span>
          <span className={`mt-3 block text-lg leading-snug ${wide ? "max-w-[40ch]" : "max-w-[32ch]"}`}>{p.tagline}</span>
          {p.modules.length > 0 ? (
            <span className="mt-5 flex flex-wrap gap-2">
              {p.modules.slice(0, wide ? 4 : 3).map((m) => (
                <span key={m.title} className="rounded-full bg-black/30 px-3 py-1 text-sm">{m.title}</span>
              ))}
            </span>
          ) : null}
        </span>
      </span>
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );

  const cls = "group relative block h-full overflow-hidden rounded-spot border border-hairline bg-surface-1 p-7 text-ink sm:p-8";
  const handlers = {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      const r = e.currentTarget.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width);
      py.set((e.clientY - r.top) / r.height);
    },
    onPointerEnter: () => setLit(true),
    onPointerLeave: () => {
      setLit(false);
      px.set(0.5);
      py.set(0.5);
    },
    onFocus: () => setLit(true),
    onBlur: () => setLit(false),
  };

  return (
    <motion.div data-motion className="h-full" style={{ rotateX, rotateY, transformPerspective: 1000 }}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...handlers}>{body}</a>
      ) : (
        <Link href={href} className={cls} {...handlers}>{body}</Link>
      )}
    </motion.div>
  );
}
