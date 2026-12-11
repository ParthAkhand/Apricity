"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Check, MapPin, ScanFace, User } from "lucide-react";

const MODES = [
  { id: "single", label: "Single", text: "One person, one face" },
  { id: "group", label: "Group", text: "A whole crew or class at once" },
] as const;

/** Face-attendance app mock: single and group mode with geotag. Auto-cycles modes unless reduced motion; buttons switch it. */
export function FaceAttendanceMock() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<0 | 1>(0);
  const [marked, setMarked] = useState(6); // server/no-JS/reduced motion: all six marked
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref); // cycle only while on screen

  useEffect(() => {
    if (reduce || !auto || !visible) return;
    const t = setInterval(() => setMode((m) => (m ? 0 : 1)), 5200);
    return () => clearInterval(t);
  }, [reduce, auto, visible]);

  useEffect(() => {
    if (reduce || mode !== 1) return;
    setMarked(0);
    const t = setInterval(() => setMarked((n) => (n >= 6 ? n : n + 1)), 550);
    return () => clearInterval(t);
  }, [reduce, mode]);

  return (
    <figure ref={ref} className="mx-auto w-full max-w-[20rem]">
      <div className="rounded-[2.5rem] border border-hairline bg-surface-1 p-3 shadow-[0_30px_80px_rgb(212_77_240/0.25)]">
        <div className="overflow-hidden rounded-[2rem] bg-canvas">
          <div className="flex items-center justify-between px-5 pb-2 pt-4 text-[13px] text-ink-muted" aria-hidden>
            <span>Attendance</span>
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-signal" />Location on</span>
          </div>
          <div className="relative mx-4 h-64 overflow-hidden rounded-card bg-surface-2" aria-hidden>
            <AnimatePresence mode="wait" initial={false}>
              {mode === 0 ? (
                <motion.div key="single" data-motion className="absolute inset-0 grid place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="relative grid h-40 w-32 place-items-center rounded-[40%] border-2 border-magenta/70">
                    <User className="h-20 w-20 text-ink-muted" strokeWidth={1.2} />
                    <span data-motion className="scan absolute inset-x-2 top-2 h-0.5 rounded-full bg-signal shadow-[0_0_12px_#F5AC45] [--scan:9rem]" />
                  </div>
                </motion.div>
              ) : (
                <motion.div key="group" data-motion className="absolute inset-0 grid grid-cols-3 place-content-center gap-3 p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className={`relative grid aspect-square place-items-center rounded-2xl border-2 transition-colors duration-300 ${i < marked ? "border-violet" : "border-hairline"}`}>
                      <User className="h-8 w-8 text-ink-muted" strokeWidth={1.4} />
                      {i < marked ? (
                        <motion.span data-motion initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-violet">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </motion.span>
                      ) : null}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="space-y-2 p-4">
            <div className="flex items-center gap-3 rounded-card bg-surface-2 p-3" aria-live="polite">
              <ScanFace className="h-5 w-5 shrink-0 text-signal" aria-hidden />
              <p className="text-sm">{mode === 0 ? "Face matched, attendance marked with location" : `${marked} of 6 marked in group mode`}</p>
            </div>
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Recognition mode">
              {MODES.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mode === i}
                  onClick={() => {
                    setAuto(false);
                    setMode(i as 0 | 1);
                  }}
                  className={`min-h-11 rounded-full text-sm font-medium transition-colors ${mode === i ? "bg-ink text-black" : "bg-surface-2 text-ink"}`}
                >
                  {m.label} <span className="sr-only">{m.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-ink-muted">{MODES[mode].text}. Illustrative screen.</figcaption>
    </figure>
  );
}
