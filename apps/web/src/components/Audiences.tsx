"use client";
import { useState } from "react";

type A = { t: string; d: string; b: string[] };

/** Switcher: a groove pressed into the paper with a cotton card riding to the chosen audience. */
export function Audiences({ items }: { items: A[] }) {
  const [i, setI] = useState(0);
  const onKey = (e: React.KeyboardEvent) => {
    const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const k = (i + n + items.length) % items.length;
    setI(k);
    document.getElementById(`aud-tab-${k}`)?.focus();
  };
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div role="tablist" aria-label="Who we serve" onKeyDown={onKey} className="groove flex flex-col gap-1 self-start p-1 sm:flex-row lg:col-span-5 lg:flex-col">
        {items.map((x, k) => (
          <button key={x.t} id={`aud-tab-${k}`} role="tab" type="button" aria-selected={k === i} aria-controls={`aud-panel-${k}`} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={`min-h-12 flex-1 whitespace-nowrap rounded-stock px-4 py-3 text-left text-base font-medium sm:px-5 sm:text-lg transition-[box-shadow,background-color,color] duration-200 ${k === i ? "stock text-ink" : "text-ink/70 hover:text-ink"}`}>
            {x.t}
          </button>
        ))}
      </div>
      {items.map((x, k) => (
        <div key={x.t} id={`aud-panel-${k}`} role="tabpanel" aria-labelledby={`aud-tab-${k}`} hidden={k !== i} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead text-ink">{x.d}</p>
          <ul className="mt-8 border-b border-rule">
            {x.b.map((y) => <li key={y} className="border-t border-rule py-4">{y}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
