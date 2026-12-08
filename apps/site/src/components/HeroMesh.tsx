"use client";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

// Blobs can overlap, so peaks stay low and a left scrim sits under the copy; measured on screen, not just in theory (DESIGN.md 1).
const blobs = [
  { c: "106 76 245", a: 0.9, pos: "right-[2%] top-[-40%] h-[80vw] w-[80vw]", anim: "drift-a 22s ease-in-out infinite alternate" },
  { c: "212 77 240", a: 0.85, pos: "right-[-22%] top-[15%] h-[58vw] w-[58vw]", anim: "drift-b 26s ease-in-out infinite alternate" },
  { c: "255 122 61", a: 0.6, pos: "bottom-[-45%] left-[-5%] h-[55vw] w-[55vw]", anim: "drift-c 18s ease-in-out infinite alternate" },
  { c: "255 85 119", a: 0.8, pos: "bottom-[-25%] right-[10%] h-[46vw] w-[46vw]", anim: "drift-a 24s ease-in-out -8s infinite alternate" },
];

/** 2. Drifting gradient mesh behind the hero; the whole layer leans up to 40px toward the pointer. */
export function HeroMesh() {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 40, damping: 20 });
  const y = useSpring(0, { stiffness: 40, damping: 20 });
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 80);
      y.set((e.clientY / window.innerHeight - 0.5) * 80);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div data-motion className="absolute inset-[-10%]" style={{ x, y }}>
        {blobs.map((b) => (
          <div
            key={b.c}
            className={`absolute rounded-full will-change-transform ${b.pos}`}
            style={{ background: `radial-gradient(closest-side, rgb(${b.c} / ${b.a}) 0%, rgb(${b.c} / 0) 100%)`, animation: b.anim, filter: "blur(48px)" }}
          />
        ))}
      </motion.div>
      {/* Scrim under the copy column keeps pure-white body text at AA wherever the blobs drift. */}
      <div className="absolute inset-0 bg-gradient-to-r from-canvas/60 via-canvas/25 via-35% to-transparent to-55%" />
      {/* Fade into the canvas so the next section starts on plain black. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}
