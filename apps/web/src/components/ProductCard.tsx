import Link from "next/link";
import { ArrowRight, ArrowUpRight, ScanFace } from "lucide-react";
import type { Product } from "@apricity/shared";
import { productHref } from "@/lib/api";

/** Code-built preview per product. Unknown slugs show their own destination, so admin-added products still look finished. */
function Preview({ product: p }: { product: Product }) {
  if (p.slug === "matrix-track-2") {
    // Illustrative ward scorecard, not data.
    const rows: [string, number][] = [["Ward 01", 82], ["Ward 02", 67], ["Ward 03", 91]];
    return (
      <div className="stock w-full max-w-[18rem] p-4" aria-hidden>
        <p className="text-sm font-medium">Ward scorecard</p>
        <ul className="mt-3 grid gap-2">
          {rows.map(([n, v]) => (
            <li key={n} className="grid grid-cols-[4.5rem_1fr_2rem] items-center gap-2 text-sm">
              <span className="text-ink/70">{n}</span>
              <span className="h-1.5 rounded-full bg-paper-300"><span className="block h-full rounded-full bg-ink" style={{ width: `${v}%` }} /></span>
              <span className="fig text-right">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (p.slug === "matrix-track") {
    return (
      <div className="stock grid aspect-square w-28 place-items-center" aria-hidden>
        <ScanFace size={52} strokeWidth={1.5} className="text-ink" />
      </div>
    );
  }
  const host = p.externalUrl ? new URL(p.externalUrl).host.replace(/^www\./, "") : p.name;
  return <span className="fig text-lg text-ink/70" aria-hidden>{host}</span>;
}

/** One product as an index row; the whole row is one link. EXTERNAL products open in a new tab and say so. */
export function ProductCard({ product: p, level = 3, lead = false, detail = false }: { product: Product; level?: 2 | 3; lead?: boolean; detail?: boolean }) {
  const Heading = `h${level}` as const;
  const external = p.landingType === "EXTERNAL";
  const cls = `group grid items-center gap-x-8 gap-y-6 border-t border-rule px-2 transition-colors duration-200 hover:bg-paper-200 lg:grid-cols-12 ${lead ? "py-16" : "py-10"}`;
  const body = (
    <>
      <div className="lg:col-span-5">
        <Heading className={`${lead ? "text-display-s" : "text-title"} max-w-none`}>{p.name}</Heading>
        <p className={`mt-3 max-w-[44ch] text-ink/80 ${lead ? "text-lead" : ""}`}>{p.tagline}</p>
        {detail && <p className="mt-4 max-w-[60ch] text-ink/70">{p.summary}</p>}
        {detail && p.audience.length > 0 && <p className="mt-4 text-sm text-muted">For {p.audience.slice(0, 3).join(", ").toLowerCase()}</p>}
      </div>
      <div className="flex min-h-24 items-center lg:col-span-4 lg:col-start-7">
        <Preview product={p} />
      </div>
      <span className="inline-flex items-center gap-2 font-medium lg:col-span-2 lg:col-start-11 lg:justify-self-end">
        <span className="underline decoration-rule-2 underline-offset-4 transition-colors duration-200 group-hover:decoration-accent-d">{external ? "Visit site" : "Explore"}</span>
        {external ? <ArrowUpRight size={18} aria-hidden /> : <ArrowRight size={18} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1" />}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </span>
    </>
  );
  return external ? (
    <a href={productHref(p)} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
  ) : (
    <Link href={productHref(p)} className={cls}>{body}</Link>
  );
}
