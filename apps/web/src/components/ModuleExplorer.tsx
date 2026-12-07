"use client";
import { useState } from "react";

type M = { title: string; description: string };

/** Module browser: the list pressed into a groove on the left, the chosen module on a cotton sheet. Data comes from the product. */
export function ModuleExplorer({ modules, audience = [] }: { modules: M[]; audience?: string[] }) {
  const [i, setI] = useState(0);
  const m = modules[i];
  const onKey = (e: React.KeyboardEvent) => {
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const k = (i + n + modules.length) % modules.length;
    setI(k);
    document.getElementById(`mod-tab-${k}`)?.focus();
  };
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div role="tablist" aria-label="Modules" aria-orientation="vertical" onKeyDown={onKey} className="groove flex gap-1 overflow-x-auto p-1 lg:col-span-5 lg:flex-col">
        {modules.map((x, k) => (
          <button key={x.title} id={`mod-tab-${k}`} role="tab" type="button" aria-selected={k === i} aria-controls="mod-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={`flex min-h-12 shrink-0 items-center gap-4 rounded-stock px-4 py-3 text-left text-lg font-medium transition-[box-shadow,background-color,color] duration-200 ${k === i ? "stock text-ink" : "text-ink/70 hover:text-ink"}`}>
            <span className="fig text-sm text-ink/60">{k + 1}</span>{x.title}
          </button>
        ))}
      </div>
      <div id="mod-panel" role="tabpanel" aria-labelledby={`mod-tab-${i}`} className="stock p-8 sm:p-12 lg:col-span-7">
        <h3 className="text-display-s">{m.title}</h3>
        <p className="mt-6 max-w-[44ch] text-lead text-ink/80">{m.description}</p>
        {audience.length > 0 && (
          <div className="mt-12 border-t border-rule pt-6">
            <p className="text-sm font-medium text-muted">Built for</p>
            <ul className="mt-3 grid gap-1">{audience.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}
