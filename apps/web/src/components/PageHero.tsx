import type { ReactNode } from "react";

/** Shared dark page hero: dot grid, glow and an animated orbit motif so inner pages match the home page. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-paper grid-bg">
      <svg className="pointer-events-none absolute right-0 top-1/2 hidden h-72 w-72 -translate-y-1/2 translate-x-1/4 md:block" viewBox="0 0 200 200" fill="none" aria-hidden>
        <circle cx="100" cy="100" r="90" stroke="#F4A51C" strokeOpacity=".25" strokeDasharray="3 6" className="dash-flow" />
        <circle cx="100" cy="100" r="60" stroke="#F4A51C" strokeOpacity=".35" />
        <circle cx="100" cy="100" r="6" fill="#F4A51C" className="hero-pulse" />
        <circle cx="160" cy="100" r="4" fill="#F4A51C" />
        <circle cx="70" cy="48" r="4" fill="#7F93A8" />
      </svg>
      <div className="container-x relative max-w-5xl pb-16 pt-14 md:pb-24 md:pt-20">
        <p className="eyebrow step-in">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.02] sm:text-6xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-paper/80">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

/** Rounded accent tile that holds an icon. */
export function IconTile({ children }: { children: ReactNode }) {
  return <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-accent/20 text-accent-d">{children}</span>;
}
