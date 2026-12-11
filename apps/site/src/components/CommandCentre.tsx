"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Illustrative demo data only, generated from the ward index so server and client render the same values.
// Not a deployment, client or claim; the figure caption says so.
const R = 34; // hex radius
const W = Math.sqrt(3) * R;
const wards = Array.from({ length: 12 }, (_, i) => {
  const row = Math.floor(i / 4);
  const col = i % 4;
  const roster = 40 + ((i * 13) % 30);
  const assets = 60 + ((i * 17) % 50);
  return {
    n: i + 1,
    cx: W / 2 + 6 + col * W + (row % 2 ? W / 2 : 0),
    cy: R + 6 + row * 1.5 * R,
    score: ((i * 7 + 3) % 8) + 3, // 3..10 on the 1-10 hygiene scale
    roster,
    present: roster - ((i * 5) % 7),
    assets,
    audited: Math.round(assets * 0.2), // the 20% rule
  };
});
const hex = (cx: number, cy: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 180) * (60 * k - 90);
    return `${(cx + (R - 2) * Math.cos(a)).toFixed(1)},${(cy + (R - 2) * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
// Hue by score band, always at 60% or less (DESIGN.md 1).
const fill = (s: number) => (s >= 8 ? "rgb(106 76 245 / 0.6)" : s >= 5 ? "rgb(212 77 240 / 0.45)" : "rgb(255 122 61 / 0.45)");

const START = [1284, 312, 61];

/** 3. Command-centre mock: ward map with scorecards, ticking counters, and the 20% rule as five passes a month. */
export function CommandCentre() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref); // timers run only while the mock is on screen
  const [sel, setSel] = useState(4);
  const [counts, setCounts] = useState(START);
  const [day, setDay] = useState(25); // server/no-JS/reduced motion: the finished month

  useEffect(() => {
    if (reduce || !visible) return;
    let t = 0;
    const tick = setInterval(() => {
      t += 1;
      setCounts(([a, b, c]) => [a + 1 + (t % 3), b + (t % 2), c + (t % 4 === 0 ? 1 : 0)]);
    }, 1800);
    setDay(1);
    const step = setInterval(() => setDay((d) => (d >= 25 ? 1 : d + 1)), 700);
    return () => {
      clearInterval(tick);
      clearInterval(step);
    };
  }, [reduce, visible]);

  const w = wards[sel];
  const pass = Math.ceil(day / 5);
  const litInPass = (((day - 1) % 5) + 1) * 5;

  return (
    <figure ref={ref} className="tile overflow-hidden p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4 text-sm">
        <span className="flex items-center gap-2 font-medium">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          Commissioner View
        </span>
        <span className="text-ink-muted">Illustrative demo data</span>
      </div>

      <div className="grid gap-6 pt-5 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-3 text-sm text-ink-muted" id="ward-help">Select a ward to see its scorecard. Arrow keys move between wards.</p>
          <svg viewBox={`0 0 ${W * 4.5 + 12} ${R * 2 + 3 * R + 12}`} className="w-full" role="group" aria-labelledby="ward-help">
            {wards.map((d, i) => (
              <g
                key={d.n}
                role="button"
                tabIndex={sel === i ? 0 : -1} // roving tab stop: one Tab into the map, arrows inside it
                aria-label={`Ward ${d.n}, hygiene score ${d.score} of 10`}
                aria-pressed={sel === i}
                className="cursor-pointer outline-none [&:focus-visible>polygon]:stroke-signal [&:focus-visible>polygon]:[stroke-width:3]"
                onPointerEnter={(e) => e.pointerType === "mouse" && setSel(i)}
                onClick={() => setSel(i)}
                onFocus={() => setSel(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSel(i);
                    return;
                  }
                  const step = { ArrowRight: 1, ArrowDown: 4, ArrowLeft: -1, ArrowUp: -4 }[e.key];
                  const next = e.key === "Home" ? 0 : e.key === "End" ? wards.length - 1 : step === undefined ? null : (i + step + wards.length) % wards.length;
                  if (next === null) return;
                  e.preventDefault();
                  (e.currentTarget.parentElement?.children[next] as SVGGElement | undefined)?.focus(); // focus selects via onFocus
                }}
              >
                <polygon
                  points={hex(d.cx, d.cy)}
                  fill={fill(d.score)}
                  stroke={sel === i ? "#F5AC45" : "#4A4C53"}
                  strokeWidth={sel === i ? 3 : 1.5}
                  className="transition-[stroke,filter] duration-200"
                  style={sel === i ? { filter: "drop-shadow(0 0 10px rgb(245 172 69 / 0.55))" } : undefined}
                />
                <text x={d.cx} y={d.cy + 5} textAnchor="middle" className="num fill-white text-[15px] font-medium" aria-hidden>
                  {d.n}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="rounded-card bg-surface-2 p-5" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.dl
              key={w.n}
              data-motion
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 gap-x-4 gap-y-5"
            >
              <div className="col-span-2">
                <dt className="text-sm text-ink-muted">Ward scorecard</dt>
                <dd className="display-md mt-1">Ward {w.n}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Hygiene score</dt>
                <dd className="num mt-1 text-2xl font-medium">{w.score}<span className="text-base text-ink-muted"> / 10</span></dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Attendance</dt>
                <dd className="num mt-1 text-2xl font-medium">{w.present}<span className="text-base text-ink-muted"> / {w.roster}</span></dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Assets</dt>
                <dd className="num mt-1 text-2xl font-medium">{w.assets}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Checked today</dt>
                <dd className="num mt-1 text-2xl font-medium">{w.audited}<span className="text-base text-ink-muted"> (20%)</span></dd>
              </div>
            </motion.dl>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 grid gap-6 border-t border-hairline pt-5 lg:grid-cols-[1fr_1.2fr]">
        <dl className="grid grid-cols-3 gap-3" aria-hidden>
          {["Attendance marked", "Photos scored", "Reports approved"].map((label, i) => (
            <div key={label} className="rounded-card bg-surface-2 p-3">
              <dt className="text-[13px] leading-tight text-ink-muted">{label}</dt>
              <dd className="num mt-2 text-xl font-medium">{counts[i].toLocaleString("en-IN")}</dd>
            </div>
          ))}
        </dl>

        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Every asset checked 5 times a month</span>
            <span className="num text-ink-muted" aria-hidden>Day {day}, pass {pass} of 5</span>
          </div>
          <div className="mt-3 flex items-center gap-4" aria-hidden>
            <div className="grid flex-1 grid-cols-[repeat(25,minmax(0,1fr))] gap-1">
              {Array.from({ length: 25 }, (_, k) => (
                <motion.span
                  key={k}
                  data-motion
                  className="h-5 rounded-[3px] bg-violet"
                  initial={false}
                  animate={{ opacity: k < litInPass ? 1 : 0.15, scaleY: k < litInPass ? 1 : 0.6 }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((p) => (
                <span key={p} className={`h-2.5 w-2.5 rounded-full transition-colors ${p < pass || (p === pass && litInPass === 25) ? "bg-signal" : "bg-hairline"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-5 text-sm text-ink-muted">
        Field supervisors check a few assets every day and their officers approve the reports, so every litter bin, toilet and beat
        in the ward is covered 5 times a month.
      </figcaption>
    </figure>
  );
}
