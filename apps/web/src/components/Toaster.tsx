"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

type T = { id: number; text: string };
const listeners = new Set<(t: T) => void>();
/** Fire a toast from anywhere on the client: toast("Saved"). */
export const toast = (text: string) => listeners.forEach((l) => l({ id: Date.now() + Math.random(), text }));

export function Toaster() {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    const add = (t: T) => {
      setItems((x) => [...x, t]);
      setTimeout(() => setItems((x) => x.filter((i) => i.id !== t.id)), 4000);
    };
    listeners.add(add);
    return () => { listeners.delete(add); };
  }, []);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 right-6 z-[500] flex flex-col gap-2">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
            className="stock flex items-center gap-2 px-4 py-3 text-sm font-medium">
            <CheckCircle2 size={18} className="text-success" aria-hidden />{t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
