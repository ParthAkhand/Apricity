/** A template remounts on every navigation, so each route fades in (CSS only: runs without script, skipped under reduced motion). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="route-in">{children}</div>;
}
