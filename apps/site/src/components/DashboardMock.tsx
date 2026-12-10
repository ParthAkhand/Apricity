import type { Product } from "@apricity/shared";

// Bar heights for the illustrative chart; fixed so server and client match.
const BARS = [52, 64, 48, 72, 68, 80, 74, 86, 78, 90, 84, 92];

/** Product dashboard mock built from the product's own data (modules as the sidebar, metrics as tiles). */
export function DashboardMock({ product: p }: { product: Product }) {
  return (
    <figure className="tile overflow-hidden" aria-label={`${p.name} dashboard, illustrative`}>
      <div className="flex items-center gap-2 border-b border-hairline px-4 py-3" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
        <span className="ml-3 text-sm text-ink-muted">{p.name}</span>
      </div>
      <div className="grid grid-cols-[minmax(0,10rem)_1fr] text-sm" aria-hidden>
        <ul className="space-y-1 border-r border-hairline p-3">
          {p.modules.slice(0, 7).map((m, i) => (
            <li key={m.title} className={`truncate rounded-lg px-2.5 py-2 ${i === 0 ? "bg-surface-2 text-ink" : "text-ink-muted"}`}>
              {m.title}
            </li>
          ))}
        </ul>
        <div className="space-y-4 p-4">
          {p.metrics.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {p.metrics.slice(0, 2).map((m) => (
                <div key={m.label} className="rounded-card bg-surface-2 p-3">
                  <p className="text-[13px] text-ink-muted">{m.label}</p>
                  <p className="num mt-1 text-xl font-medium">{m.value}</p>
                </div>
              ))}
            </div>
          ) : null}
          <div className="rounded-card bg-surface-2 p-3">
            <p className="text-[13px] text-ink-muted">Coverage this month</p>
            <div className="mt-3 flex h-24 items-end gap-1.5">
              {BARS.map((h, i) => (
                <span key={i} data-motion className="grow flex-1 rounded-t-[3px] bg-violet" style={{ height: `${h}%`, animationDelay: `${300 + i * 40}ms`, opacity: (0.55 + i * 0.035).toFixed(2) }} />
              ))}
            </div>
          </div>
          <ul className="space-y-2">
            {p.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-center justify-between gap-3 rounded-lg border border-hairline px-3 py-2">
                <span className="truncate">{f}</span>
                <span className="h-2 w-2 shrink-0 rounded-full bg-signal" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="border-t border-hairline px-4 py-3 text-sm text-ink-muted">Illustrative demo data</figcaption>
    </figure>
  );
}
