"use client";
import { useEffect, useRef, useState } from "react";
import { Camera, MapPin } from "lucide-react";

const steps = [
  { who: "Field supervisor", t: "Takes a geo-tagged photo", d: "Photo and location are captured together at the asset." },
  { who: "AI", t: "Scores hygiene 1 to 10", d: "Every photo gets a hygiene score automatically." },
  { who: "Sector In-charge", t: "Approves the report", d: "Checks and approves the reports for their sector." },
  { who: "City Commissioner", t: "Reviews the result", d: "Planned vs actual manpower drives penalty deductions." },
];

/** The audit slip: one cotton record that gains a part at each step. All values on it are samples. */
function Slip({ step }: { step: number }) {
  const show = (k: number) => `transition-opacity duration-300 ${step >= k ? "opacity-100" : "opacity-0"}`;
  return (
    <figure className="stock relative mx-auto w-full max-w-[30rem] p-5 sm:p-8" aria-label="Sample sanitation audit record" role="img">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/80 pb-3">
        <p className="text-lg font-semibold">Sanitation audit</p>
        <p className="fig text-sm text-ink/70">Sample</p>
      </div>
      <dl className="mt-4 grid grid-cols-[6.5rem_1fr] gap-y-2 text-sm">
        <dt className="text-ink/70">Asset</dt><dd>Litter bin, beat 04</dd>
        <dt className="text-ink/70">Captured by</dt><dd>Field supervisor</dd>
      </dl>
      <div className={`mt-6 grid aspect-[16/9] place-items-center rounded-input bg-paper-200 text-ink/70 ${show(0)}`}>
        <span className="grid justify-items-center gap-2 text-sm"><Camera size={28} strokeWidth={1.5} aria-hidden />Photo of the asset</span>
      </div>
      <p className={`mt-2 flex items-center gap-1 text-sm text-ink/70 ${show(0)}`}><MapPin size={14} aria-hidden />Geo-tag and time attached</p>
      <div className={`mt-6 flex items-end justify-between border-t border-rule pt-4 ${show(1)}`}>
        <p className="text-sm text-ink/70">Hygiene score</p>
        <p className="fig text-4xl leading-none">8<span className="text-lg text-ink/60"> / 10</span></p>
      </div>
      <div className={`mt-6 flex items-end justify-between border-t border-rule pt-4 ${show(2)}`}>
        <p className="text-sm text-ink/70">Approved by</p>
        <p className="font-medium">Sector In-charge</p>
      </div>
      <p aria-hidden className={`pressed absolute right-5 top-[30%] sm:right-8 rounded-stock border-2 border-paid/70 px-3 py-1 text-3xl ${step >= 3 ? "press-in opacity-100" : "opacity-0"}`} style={{ transform: "rotate(-6deg)" }}>Reviewed</p>
    </figure>
  );
}

/** Pinned run: the slip holds still while the four steps scroll past; a step can also be picked. */
export function AuditFlow() {
  // Default is the finished record, so no-script and the server render show every part.
  const [i, setI] = useState(steps.length - 1);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    setI(0);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setI(Number((e.target as HTMLElement).dataset.k)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
        <div className="desk rounded-card px-3 py-8 sm:px-12 sm:py-12" aria-live="polite"><Slip step={i} /></div>
      </div>
      <ol className="grid gap-4 lg:col-span-5 lg:col-start-8 lg:gap-0">
        {steps.map((s, k) => (
          <li key={s.t} data-k={k} ref={(el) => { refs.current[k] = el; }} className="lg:flex lg:min-h-[60vh] lg:items-center">
            <button type="button" onClick={() => setI(k)} aria-current={k === i ? "step" : undefined}
              className={`grid w-full gap-2 rounded-stock border-t border-rule py-6 pr-4 text-left transition-colors duration-200 ${k === i ? "text-ink" : "text-ink/70 hover:text-ink"}`}>
              <span className="text-sm font-medium text-muted">Step {k + 1}, {s.who}</span>
              <span className="font-display text-title font-semibold tracking-[-0.015em]">{s.t}</span>
              <span className="max-w-[40ch]">{s.d}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
