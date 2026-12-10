"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** 6. Counts the leading number of a stat ("11+") up from 0 when seen. The final value is in the server HTML. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const m = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || reduce || !seen) return;
    const [, n, rest] = m;
    const controls = animate(0, Number(n), {
      duration: 1.4,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${rest}`),
    });
    return () => controls.stop();
  }, [seen, reduce, value]); // m is derived from value

  return (
    <span ref={ref} className="num">
      {value}
    </span>
  );
}
