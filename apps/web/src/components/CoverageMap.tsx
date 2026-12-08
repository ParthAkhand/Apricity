"use client";
import { useEffect, useState } from "react";

// Illustrative ward map: assets light up in five daily passes of 20% each (the 20% rule).
const W = 640, H = 460, DAY_MS = 900;

// Deterministic pseudo-random positions so server and client render the same SVG.
const assets = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  // Rounded so tiny Math.sin differences between engines cannot cause a hydration mismatch.
  return { x: Math.round(30 + r(1) * (W - 60)), y: Math.round(30 + r(2) * (H - 60)), day: i % 5, jitter: Math.floor(r(3) * 6) };
});
// Ward boundaries and main roads, drawn by hand.
const wards = ["M0 170 L210 150 L250 0", "M210 150 L260 300 L0 330", "M260 300 L420 260 L470 460", "M250 0 L330 130 L420 260 L640 230", "M330 130 L640 90"];
const roads = ["M0 240 C160 220 300 200 640 160", "M180 0 C200 160 240 320 300 460", "M420 0 C430 140 470 300 520 460"];

export function CoverageMap() {
  const [day, setDay] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setDay(5);
    const id = setInterval(() => setDay((d) => (d >= 5 ? (clearInterval(id), d) : d + 1)), DAY_MS);
    return () => clearInterval(id);
  }, []);
  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden>
        {roads.map((d) => <path key={d} d={d} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="10" strokeLinecap="round" />)}
        {wards.map((d) => <path key={d} d={d} fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.2" strokeDasharray="6 6" />)}
        <path d="M0 400 C120 380 200 420 300 405 S520 360 640 380" fill="none" stroke="#2A4C6E" strokeWidth="18" strokeLinecap="round" />
        {assets.map((a, i) => (
          <circle key={i} cx={a.x} cy={a.y} r="5" className={a.day < day ? "asset is-on" : "asset"} style={{ transitionDelay: `${a.jitter * 60}ms` }} />
        ))}
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-4">
        <div aria-live="polite">
          <p className="font-display text-4xl font-bold tabular-nums text-accent sm:text-5xl">{day * 20}%</p>
          <p className="text-sm text-paper/75">{day === 0 ? "of assets checked" : `of assets checked after day ${day}`}</p>
        </div>
        <p className="max-w-xs text-sm text-paper/60">
          Illustrative. Each Daroga covers 20% of their assets a day, so a full round takes five days.
        </p>
      </figcaption>
    </figure>
  );
}
