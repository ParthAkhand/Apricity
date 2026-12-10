"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";

type Step = { title: string; description: string };

/** 6. Scroll-linked steps: a line fills with section progress and the step nearest the viewport centre lights up. */
export function HowItWorks({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-4 pl-10 sm:pl-14">
      <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-0.5 bg-hairline sm:left-[23px]" />
      <motion.span aria-hidden data-motion className="absolute bottom-2 left-[15px] top-2 w-0.5 origin-top bg-signal sm:left-[23px]" style={{ scaleY: fill }} />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative rounded-card p-5 transition-colors duration-300 sm:p-6"
          style={{ backgroundColor: active === i ? "#141414" : "transparent" }}
          viewport={{ margin: "-45% 0px -45% 0px" }}
          onViewportEnter={() => setActive(i)}
        >
          <span
            aria-hidden
            className={`num absolute -left-10 top-5 grid h-8 w-8 place-items-center rounded-full border text-sm transition-colors duration-300 sm:-left-14 sm:top-6 sm:h-12 sm:w-12 ${
              active >= i ? "border-signal bg-signal text-black" : "border-hairline bg-canvas text-ink-muted"
            }`}
          >
            {i + 1}
          </span>
          <h3 className="display-md">{s.title}</h3>
          <p className={`mt-3 max-w-[56ch] text-lg transition-colors duration-300 ${active === i ? "text-ink" : "text-ink-muted"}`}>{s.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}
