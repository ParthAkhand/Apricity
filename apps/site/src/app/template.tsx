"use client";
import { motion } from "framer-motion";
import { useEffect } from "react";

// 7. Route transition. Skipped on the first load so the server HTML is never hidden (protects LCP).
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const animate = !firstLoad;
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <motion.div
      data-motion
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
