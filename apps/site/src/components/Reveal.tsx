/** 6. Fades and lifts its content in once on scroll. Server component: the observer is the inline script in layout.tsx,
 *  so content never depends on hydration and stays visible without JS. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div data-reveal className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
