/** 6. Fades and lifts its content in once on scroll. Server component: the observer is the inline script in layout.tsx,
 *  so content never depends on hydration and stays visible without JS. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    // The inline observer may add data-shown before hydration; that mismatch is intended.
    <div data-reveal suppressHydrationWarning className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
