"use client";
import { useState } from "react";

// Illustrative sample: every figure here is decoration, not real data.
const wards = [
  { n: "Ward A", v: 82, x: 70, y: 60, audits: 34, present: 118 },
  { n: "Ward B", v: 67, x: 210, y: 50, audits: 27, present: 96 },
  { n: "Ward C", v: 91, x: 90, y: 140, audits: 41, present: 104 },
  { n: "Ward D", v: 58, x: 220, y: 135, audits: 26, present: 94 },
];

/** The command view built as a cotton sheet: pick a ward on the map or the list, its row and figures follow. */
export function LiveCommand() {
  const [sel, setSel] = useState(0);
  const w = wards[sel];
  const stats: [string, string | number][] = [["Selected", w.n], ["Audits today", w.audits], ["Present", w.present]];
  return (
    <figure className="stock p-6 sm:p-12">
      <figcaption className="mb-5 flex items-baseline justify-between gap-4 border-b border-ink/80 pb-3">
        <span className="text-lg font-semibold">Command view</span>
        <span className="text-sm text-ink/70">Sample data</span>
      </figcaption>
      <div className="grid gap-5 sm:grid-cols-5">
        <svg viewBox="0 0 300 210" className="rounded-input bg-paper-200 text-ink sm:col-span-3" role="group" aria-label="Ward map. Use the ward list to select a ward.">
          {[50, 105, 160].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="var(--color-rule-2)" />)}
          {[75, 150, 225].map((x) => <line key={x} y1="0" y2="210" x1={x} x2={x} stroke="var(--color-rule-2)" />)}
          {wards.map((k, i) => (
            <g key={k.n} onClick={() => setSel(i)} className="cursor-pointer">
              <circle cx={k.x} cy={k.y} r="16" fill="var(--color-accent)" fillOpacity={i === sel ? 0.35 : 0} />
              <circle cx={k.x} cy={k.y} r="5" fill={i === sel ? "var(--color-ink)" : "var(--color-muted)"} />
              <text x={k.x} y={k.y + 28} textAnchor="middle" fontSize="10" fill="var(--color-ink-2)">{k.n}</text>
            </g>
          ))}
        </svg>
        <div className="grid content-start gap-1 sm:col-span-2">
          {wards.map((k, i) => (
            <button key={k.n} type="button" onClick={() => setSel(i)} aria-pressed={i === sel}
              className={`block w-full rounded-input px-3 py-2 text-left transition-colors duration-200 ${i === sel ? "bg-paper-300" : "hover:bg-paper-200"}`}>
              <span className="flex justify-between text-sm"><span className={i === sel ? "font-medium" : ""}>{k.n}</span><span className="fig">{k.v}</span></span>
              <span className="mt-2 block h-1.5 rounded-full bg-paper-300"><span className="bar-in block h-full rounded-full bg-ink" style={{ width: `${k.v}%` }} /></span>
            </button>
          ))}
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-3 border-t border-rule pt-4">
        {stats.map(([l, v], k) => (
          <div key={l} className={`flex flex-col-reverse gap-1 ${k > 0 ? "border-l border-rule pl-4" : ""}`}>
            <dt className="text-sm text-ink/70">{l}</dt>
            <dd className="fig text-xl">{v}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
