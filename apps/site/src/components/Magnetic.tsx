"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** 5. Pulls its child up to 8px toward the pointer (mouse/pen only), springs back on leave. */
export function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 });
  return (
    <motion.span
      data-motion
      className={`inline-flex ${className ?? ""}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 16);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
